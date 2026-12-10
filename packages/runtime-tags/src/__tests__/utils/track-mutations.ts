import type { JSDOM, VirtualConsole } from "jsdom";
import format, { plugins } from "pretty-format";

import {
  captureConsole,
  type ConsoleRecord,
  formatConsoleRecord,
} from "./capture-console";
import * as nodeInfo from "./get-node-info";

const { DOMElement, DOMCollection } = plugins;

// `ignoreConsole` drops records the fixture expects (a debug-only
// rejection warning), so debug and optimize logs still match.
export default function createMutationTracker(
  browser: {
    window: JSDOM["window"];
    virtualConsole: VirtualConsole;
  },
  /** Rejections the run leaves unhandled by design (`String(reason)`). */
  allowedRejections: string[] = [],
  ignoreConsole?: RegExp,
  runtimeId?: string,
) {
  let cleaned = false;
  let hasRendered = false;
  let pendingMutations: undefined | MutationRecord[];
  const { window, virtualConsole } = browser;
  const logs: string[] = [];
  const errors: Set<Error> = new Set();
  const consoleCapture = captureConsole(virtualConsole);
  const observer = new window.MutationObserver((records) => {
    if (pendingMutations) {
      pendingMutations = [...pendingMutations, ...records];
    } else {
      // TODO: throw
      pendingMutations = records;
      logRecords();
    }
  });
  window.addEventListener("error", handleError);
  // jsdom never fires a window's `unhandledrejection`; Node reports every realm's.
  process.on("unhandledRejection", handleRejection);

  return {
    beginUpdate() {
      pendingMutations = [];
    },
    logErrors(update: unknown) {
      if (!errors.size) {
        throw new Error("Expected error to be thrown");
      }

      if (cleaned) {
        throw new Error(`logError called after cleanup`);
      }

      logs.push(getErrorStatusString([...errors], update, hasRendered));
      errors.clear();
      hasRendered = true;
    },
    logRender(input: unknown) {
      observer.observe(window.document, {
        attributes: true,
        attributeOldValue: true,
        characterData: true,
        characterDataOldValue: true,
        childList: true,
        subtree: true,
      });

      this.logUpdate(input);
      hasRendered = true;
    },
    logStatus(status: string) {
      logs.push(status);
    },
    logUpdate(update?: unknown) {
      const pending = observer.takeRecords();
      if (pending.length) {
        pendingMutations = pendingMutations
          ? [...pendingMutations, ...pending]
          : pending;
      }

      throwErrors();
      logRecords(update);
    },
    /** What changed since `beginUpdate` (nodes, values, console), taken
     * unlogged: for a step that must leave the page as it is. */
    takeChanges() {
      const records = [...(pendingMutations || []), ...observer.takeRecords()];
      pendingMutations = undefined;
      const changes: Change[] = [];
      for (const record of records) {
        if (changesValue(record)) pushChanges(record, changes, runtimeId);
      }
      return [
        ...changes.map(({ text }) => text),
        ...consoleCapture.records().map(formatConsoleRecord),
      ].filter(Boolean);
    },
    getLogs() {
      return logs.length ? logs.join("\n\n") + "\n" : "";
    },
    /** The latest step's entry: its console output names a rejection's reason. */
    getLastLog() {
      return logs[logs.length - 1] || "";
    },
    async cleanup() {
      observer.disconnect();
      consoleCapture.cleanup();
      // A rejection the last step left surfaces once its task ends.
      await new Promise((resolve) => setImmediate(resolve));
      window.removeEventListener("error", handleError);
      process.off("unhandledRejection", handleRejection);
      throwErrors();
      cleaned = true;
    },
  };

  function logRecords(update?: unknown) {
    if (cleaned) {
      throw new Error(`log called after cleanup`);
    }

    const entry = getStatusString(
      window.document.body,
      pendingMutations || [],
      consoleCapture
        .records()
        .filter((record) => !ignoreConsole?.test(String(record.args[0]))),
      update,
      hasRendered,
      runtimeId,
    );
    if (entry !== null) logs.push(entry);
    pendingMutations = undefined;
  }

  function throwErrors() {
    switch (errors.size) {
      case 0:
        return;
      case 1:
        for (const err of errors) throw err;
        break;
      default:
        throw new AggregateError(
          errors,
          `\n${[...errors].join("\n").replace(/^(?!\s*$)/gm, "\t")}`,
        );
    }
  }

  function handleError(ev: ErrorEvent) {
    errors.add(ev.error.detail || ev.error);
    ev.preventDefault();
  }

  function handleRejection(reason: Error) {
    if (!allowedRejections.includes(String(reason))) errors.add(reason);
  }
}

// The body as the render log prints it, markers, scripts and whitespace dropped.
// A comparison (`compare`) drops the log's default marks and an empty `class`/`style`.
export function formatBody(body: Document["body"], compare?: PageCompare) {
  pageCompare = compare;
  const clone = cloneAndSanitize(body);
  return Array.from(clone.childNodes, formatNode)
    .filter(Boolean)
    .join("\n")
    .trim();
}

/** A comparison prints each control's live value (`values`), its default there
 * (`defaults`), or its live value and any default that differs (`all`). */
export type PageCompare = "values" | "defaults" | "all";

function formatNode(node: Node) {
  return format(node, { plugins: [DOMElement, DOMCollection] }).trim();
}

let pageCompare: PageCompare | undefined;
function cloneAndSanitize(body: Document["body"]) {
  const clone = body.cloneNode(true) as ParentNode;
  const ignoredNodes: ChildNode[] = [];
  normalizeTree(body, clone, ignoredNodes);
  for (const node of ignoredNodes) {
    node.remove();
  }
  clone.normalize();
  return clone;
}

function normalizeTree(source: Node, target: Node, ignoredNodes: ChildNode[]) {
  if (nodeInfo.isIgnoredNode(target)) {
    ignoredNodes.push(target);
    return;
  }
  if (nodeInfo.isElement(target) && nodeInfo.isElement(source)) {
    const style = target.getAttribute("style");
    if (style !== null) {
      const normalized = style
        .split(";")
        .map((decl) => decl.trim())
        .filter((decl) => decl !== "")
        .map((decl) => {
          const [property, value] = decl.split(":");
          return `${property
            .trim()
            .replace(/-([a-z])/g, (_, letter) =>
              letter.toUpperCase(),
            )}:${value.trim()}`;
        })
        .sort()
        .join(";");
      if (normalized || !pageCompare) {
        target.setAttribute("style", normalized);
      } else {
        target.removeAttribute("style");
      }
    }
    if (pageCompare && target.getAttribute("class") === "") {
      target.removeAttribute("class");
    }

    const printDefaults = pageCompare === "defaults";
    if (nodeInfo.isInputElement(target) && nodeInfo.isInputElement(source)) {
      if (target.type === "checkbox" || target.type === "radio") {
        markDefault(
          target,
          "default-checked",
          source.defaultChecked,
          source.checked,
        );
        if (printDefaults ? source.defaultChecked : source.checked) {
          target.setAttribute("checked", "");
        } else {
          target.removeAttribute("checked");
        }
      } else {
        markDefault(target, "default-value", source.defaultValue, source.value);
        const value = printDefaults ? source.defaultValue : source.value;
        if (value) {
          target.setAttribute("value", value);
        } else {
          target.removeAttribute("value");
        }
      }
    } else if (
      nodeInfo.isTextAreaElement(target) &&
      nodeInfo.isTextAreaElement(source)
    ) {
      markDefault(target, "default-value", source.defaultValue, source.value);
      target.textContent = printDefaults ? source.defaultValue : source.value;
    } else if (
      nodeInfo.isOptionElement(target) &&
      nodeInfo.isOptionElement(source)
    ) {
      markDefault(
        target,
        "default-selected",
        source.defaultSelected,
        source.selected,
      );
      if (printDefaults ? source.defaultSelected : source.selected) {
        target.setAttribute("selected", "");
      } else {
        target.removeAttribute("selected");
      }
    }
  }

  for (let i = 0; i < source.childNodes.length; i++) {
    normalizeTree(source.childNodes[i], target.childNodes[i], ignoredNodes);
  }
}

// The log marks a default that is set and differs from what shows; `all`
// marks any that differs, so an unset default shows as `""` or `"false"`.
function markDefault(
  target: Element,
  name: string,
  defaultValue: string | boolean,
  shown: string | boolean,
) {
  if (
    defaultValue !== shown &&
    (pageCompare === "all" || (!pageCompare && defaultValue))
  ) {
    target.setAttribute(name, defaultValue === true ? "" : `${defaultValue}`);
  }
}

function getUpdateString(update: unknown) {
  switch (typeof update) {
    case "function":
      return `\n\`\`\`js\n${getFunctionBody(update.toString())}\n\`\`\``;
    case "string":
      return ` ${update}`;
  }

  if (update == null || !Object.keys(update).length) return "";
  return ` \`${JSON.stringify(update)}\``;
}

function getStatusString(
  body: Document["body"] | null,
  mutationRecords: MutationRecord[],
  consoleRecords: ConsoleRecord[],
  update: unknown,
  hasRendered: boolean,
  runtimeId?: string,
): string | null {
  const updateStr = getUpdateString(update);
  // In page order of where each change landed, so a step reads top to bottom
  // rather than in the order its independent renders happened to run.
  const changes: Change[] = [];
  for (const record of mutationRecords) {
    pushChanges(record, changes, runtimeId);
  }
  changes.sort((a, b) => compareChanges(a, b, runtimeId));
  let formattedMutations = "";
  for (const { text } of changes) {
    formattedMutations += formattedMutations ? `\n${text}` : text;
  }
  const formattedConsole = consoleRecords
    .map(formatConsoleRecord)
    .filter(Boolean)
    .join("\n");
  const formattedHTML =
    !body || (hasRendered && !formattedMutations) ? "" : formatBody(body);

  if (
    hasRendered &&
    !(updateStr || formattedMutations || formattedConsole || formattedHTML)
  ) {
    return null;
  }

  let result = `# ${hasRendered ? "Update" : "Render"}${updateStr}`;
  if (formattedHTML) result += `\n\`\`\`html\n${formattedHTML}\n\`\`\``;
  if (formattedMutations)
    result += `\n## Change\n\`\`\`\n${formattedMutations}\n\`\`\``;
  if (formattedConsole)
    result += `\n## Console\n\`\`\`\n${formattedConsole}\n\`\`\``;
  return result;
}

function getErrorStatusString(
  errors: Error[],
  update: unknown,
  hasRendered: boolean,
) {
  return `# ${hasRendered ? "Update" : "Render"}${getUpdateString(update)}\n## Error\n\`\`\`\n${errors.map((err) => err.message).join("\n\n")}\n\`\`\``;
}

interface Change {
  text: string;
  at: number[] | undefined;
  // Where a removed node landed, if it moved.
  landed?: number[];
}

function pushChanges(
  record: MutationRecord,
  changes: Change[],
  runtimeId?: string,
) {
  const { target, oldValue } = record;

  if (record.type === "characterData") {
    if (!target.parentNode || !isIgnoredMutationNode(target.parentNode)) {
      changes.push({
        text: `UPDATE: ${nodeInfo.getNodePath(target, runtimeId)} ${JSON.stringify(
          oldValue || "",
        )} => ${JSON.stringify(target.nodeValue || "")}`,
        at: getPagePath(target),
      });
    }
  } else if (isIgnoredMutationNode(target)) {
    return;
  } else if (record.type === "attributes") {
    const { attributeName } = record;
    const newValue = (target as HTMLElement).getAttribute(
      attributeName as string,
    );
    changes.push({
      text: `UPDATE: ${nodeInfo.getNodePath(target, runtimeId)}[${attributeName}] ${JSON.stringify(
        oldValue,
      )} => ${JSON.stringify(newValue)}`,
      at: getPagePath(target),
    });
  } else {
    // Nodes are named where they ended up or under their parent, never by a
    // sibling, which depends on the order the step's changes ran in.
    let removed: Node[] | undefined;
    for (const node of record.removedNodes) {
      if (!isIgnoredMutationNode(node)) (removed ||= []).push(node);
    }
    let inserted = "";
    let at: number[] | undefined;
    for (const node of record.addedNodes) {
      if (isIgnoredMutationNode(node)) continue;
      if (inserted) inserted += ", ";
      if (node.isConnected) {
        at ||= getPagePath(node);
        inserted += nodeInfo.isElement(node)
          ? nodeInfo.getNodePath(node, runtimeId)
          : nodeInfo.getNodeSelector([node], node.parentNode!, runtimeId);
      } else {
        inserted += nodeInfo.getNodeSelector([node], target, runtimeId);
      }
    }
    if (removed) {
      changes.push({
        text: `REMOVE: ${nodeInfo.getNodeSelector(removed, target, runtimeId)}`,
        at: getPositionIn(target),
        landed: getPagePath(removed[0]),
      });
    }
    if (inserted) {
      changes.push({
        text: `INSERT: ${inserted}`,
        at: at || getPositionIn(target),
      });
    }
  }
}

// Under a node, ahead of its children.
function getPositionIn(node: Node) {
  const path = getPagePath(node);
  path?.push(-0.5);
  return path;
}

// Child indices from the document down, counting only nodes the log shows.
function getPagePath(node: Node) {
  if (!node.isConnected) return;
  const path: number[] = [];
  for (let cur = node; cur.parentNode; cur = cur.parentNode) {
    let index = 0;
    for (let sib = cur.previousSibling; sib; sib = sib.previousSibling) {
      if (!isIgnoredMutationNode(sib)) index++;
    }
    path.push(index);
  }
  return path.reverse();
}

// Ancestors before their descendants, changes out of the page last. Ties go by
// text, whose structural ids each build names apart, then by where a moved node landed.
function compareChanges(a: Change, b: Change, runtimeId?: string) {
  const at = comparePaths(a.at, b.at);
  if (at) return at;
  const aText = runtimeId
    ? nodeInfo.normalizeStructuralIds(a.text, runtimeId)
    : a.text;
  const bText = runtimeId
    ? nodeInfo.normalizeStructuralIds(b.text, runtimeId)
    : b.text;
  return aText < bText
    ? -1
    : aText > bText
      ? 1
      : comparePaths(a.landed, b.landed);
}

// Page order, paths out of the page last.
function comparePaths(a: number[] | undefined, b: number[] | undefined) {
  if (a && b) {
    for (let i = 0; i < a.length && i < b.length; i++) {
      if (a[i] !== b[i]) return a[i] - b[i];
    }
    return a.length - b.length;
  }
  return a ? -1 : b ? 1 : 0;
}

// A write of the value already there changes nothing.
function changesValue(record: MutationRecord) {
  switch (record.type) {
    case "attributes":
      return (
        record.oldValue !==
        (record.target as Element).getAttribute(record.attributeName!)
      );
    case "characterData":
      return record.oldValue !== record.target.nodeValue;
    default:
      return true;
  }
}

function isIgnoredMutationNode(node: Node) {
  if (!nodeInfo.isIgnoredNode(node)) return false;
  return !(
    nodeInfo.isElement(node) && /^(?:LINK|STYLE|TITLE)$/i.test(node.tagName)
  );
}

function getFunctionBody(rawSource: string) {
  // Node's type stripping blanks out type annotations, so `fn.toString()`
  // contains space runs where generics/assertions were; collapse them,
  // leaving string/template literals untouched.
  const source = rawSource.replace(
    /(["'`])(?:\\.|(?!\1)[^\\])*\1|(\S) +(?=[.),;\]])|(\S) {2,}/g,
    (match, quote, beforePunct, beforeRun) =>
      quote ? match : beforePunct || beforeRun,
  );
  const match = source.match(/^[^(=]*(?:\(.*?\))?(?:\s*=>)?\s*({)?/m);
  if (match) {
    if (match[1]) {
      return trimDedent(
        source
          .slice(match[0].length)
          .replace(/\s*}\s*$/, "")
          .trim(),
      );
    }
    return trimDedent(source.slice(match[0].length).replace(/;?\s*$/, ";"));
  }

  return trimDedent(source);
}

function trimDedent(str: string) {
  let indent = Infinity;
  for (const [space] of str.matchAll(/^[ \t]+(?=\S)/gm)) {
    if (space.length < indent) indent = space.length;
  }

  return str
    .replace(/^[ \t]+/gm, (space) =>
      space.length < indent ? space : space.slice(indent),
    )
    .trim();
}
