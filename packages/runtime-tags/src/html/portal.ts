import {
  assertUniqueClassNames,
  assertUniqueStyleProperties,
  assertValidAttrValue,
  assertValidPortalTarget,
} from "../common/errors";
import {
  IMPORTANT_REG,
  isNotNullishOrFalse,
  parseStyleDecls,
  SIMPLE_ID_REG,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../common/helpers";
import { PORTAL_BRANCH_REGISTER_ID } from "../common/meta";
import { concat, type Opt, push } from "../common/opt";
import { type Accessor, AccessorProp, ResumeSymbol } from "../common/types";
import { _escape_script } from "./content";
import { toAccess, toObjectKey } from "./serializer";
import {
  $chunk,
  _resume_branch,
  _scope,
  _scope_id,
  _script,
  Chunk,
  concatScripts,
  getContext,
  isInResumedBranch,
  kBranchId,
  kInPlaceholder,
  kInPortalBody,
  kInShow,
  type PartialScope,
  type State,
  withBranchId,
  withContext,
} from "./writer";

// Like withBranches on the client, only retained helpers enable the writer
// hooks. It must be on before the first placeholder, even when the portal
// itself is behind an unresolved await.
export let portalsEnabled: 1 | undefined;
function withPortals<T>(fn: T) {
  portalsEnabled = 1;
  return fn;
}

// Writes follow their chunk through forks, lazy channels and reorders.
// Only a chunk with external work allocates this record.
export class PortalWrites {
  ops?: Map<string, PortalOps>;
  bodies: Opt<Chunk>;
  undo = "";
  entry?: PortalOps;
}

export function mergePortals(
  before: PortalWrites | undefined,
  after: PortalWrites | undefined,
) {
  if (!before) return after;
  if (!after) return before;
  before.ops = mergePortalMaps(before.ops, after.ops);
  before.bodies = concat(before.bodies, after.bodies);
  before.undo = concatScripts(before.undo, after.undo);
  return before;
}

export interface PortalOps {
  target: string;
  refs?: string;
  owner?: string;
  undo?: boolean;
  classes?: string[];
  styles?: [prop: string, val: string][];
  attrs?: [name: string, val: string][];
}

export function quoteScriptString(str: string) {
  return _escape_script(JSON.stringify(str));
}

export function portalTargetExpr(target: string) {
  switch (target) {
    case "html":
      return "document.documentElement";
    case "body":
      return "document.body";
    case "head":
      return "document.head";
    default:
      return SIMPLE_ID_REG.test(target)
        ? `document.getElementById(${quoteScriptString(target.slice(1))})`
        : `document.querySelector(${quoteScriptString(target)})`;
  }
}

function getOps(target: string): PortalOps {
  const portals = ($chunk.portals ||= new PortalWrites());
  const map = (portals.ops ||= new Map());
  // A streamed owner must be independently dismissible. A scope can own
  // several portals but their lifetime ends together.
  if ($chunk.boundary.withinCatch || getContext(kInPlaceholder)) {
    if (portals.entry) return portals.entry;
    const owner = $chunk.boundary.state.nextReorderId();
    const entry = (portals.entry = { target, owner });
    map.set("\0" + owner, entry);
    return entry;
  }
  let ops = map.get(target);
  if (!ops) {
    ops = { target };
    map.set(target, ops);
  }
  return ops;
}

export function mergePortalMaps(
  dest: Map<string, PortalOps> | undefined,
  src: Map<string, PortalOps> | undefined,
): Map<string, PortalOps> | undefined {
  if (!src) return dest;
  if (!dest) return src;
  for (const [target, srcOps] of src) {
    const destOps = dest.get(target);
    if (!destOps) {
      dest.set(target, srcOps);
    } else {
      if (srcOps.refs) destOps.refs = (destOps.refs || "") + srcOps.refs;
      if (MARKO_DEBUG) {
        if (srcOps.classes)
          for (const name of srcOps.classes)
            assertAvailable(destOps, "class", name);
        if (srcOps.styles)
          for (const [name] of srcOps.styles)
            assertAvailable(destOps, "style property", name);
        if (srcOps.attrs)
          for (const [name] of srcOps.attrs)
            assertAvailable(destOps, "attribute", name);
      }
      if (srcOps.classes)
        destOps.classes = concat(destOps.classes, srcOps.classes);
      if (srcOps.styles) destOps.styles = concat(destOps.styles, srcOps.styles);
      if (srcOps.attrs) destOps.attrs = concat(destOps.attrs, srcOps.attrs);
    }
  }
  return dest;
}

// Inline callbacks use single lower-case names and "_" as parameters.
// Qualify runtime ids in that namespace to keep them visible inside callbacks.
export function portalRuntimePrefix(state: State) {
  const { runtimePrefix } = state;
  return /^[a-z_]\./.test(runtimePrefix)
    ? "self." + runtimePrefix
    : runtimePrefix;
}

// Most selector writes can apply immediately. Only a selector that hasn't
// matched yet needs another lookup when the in-order stream completes.
// Static pages have no walker, so use a render-local slot on the root element.
function portalRetries(state: State) {
  return (
    "document.documentElement[" +
    quoteScriptString("0p" + state.commentPrefix) +
    "]"
  );
}

export function flushPortalRetries(state: State) {
  const queue = portalRetries(state);
  return `${queue}?.forEach(f=>f());${queue}=null`;
}

export function serializePortalOps(
  map: Map<string, PortalOps>,
  state: State,
  selectors?: Map<string, string>,
  async = false,
): string {
  const runtimePrefix = portalRuntimePrefix(state);
  let result = "";
  for (const ops of map.values()) {
    const stmts: string[] = [];
    const targetCode =
      selectors?.get(ops.target) || portalTargetExpr(ops.target);
    const shared =
      ops.target === "body"
        ? state.serializer.documentBody
        : ops.target === "html"
          ? state.serializer.documentElement
          : state.needsWalkerRuntime;
    if (shared) {
      if (ops.classes) stmts.push('e["0c"]||=new Set(e.classList)');
      if (ops.styles) stmts.push('e["0s"]||=new Set(e.style)');
      if (state.hasSpread)
        stmts.push('e["0a"]||=new Set(e.getAttributeNames())');
    }

    if (ops.classes) {
      if (MARKO_DEBUG) {
        for (const c of ops.classes) {
          stmts.push(
            `if(e.classList.contains(${quoteScriptString(c)}))throw new Error(${quoteScriptString(`The class \`${c}\` is already present on \`<portal=${JSON.stringify(ops.target)}>\`.`)} )`,
          );
        }
      }
      stmts.push(
        `e.classList.add(${ops.classes.map(quoteScriptString).join(",")})`,
      );
    }

    if (ops.styles) {
      for (const [prop, rawVal] of ops.styles) {
        const important = IMPORTANT_REG.test(rawVal);
        const val = important ? rawVal.replace(IMPORTANT_REG, "") : rawVal;
        if (MARKO_DEBUG) {
          stmts.push(
            `if(e.style.getPropertyValue(${quoteScriptString(prop)}))throw new Error(${quoteScriptString(`The style property \`${prop}\` is already set on \`<portal=${JSON.stringify(ops.target)}>\`.`)} )`,
          );
        }
        stmts.push(
          important
            ? `e.style.setProperty(${quoteScriptString(prop)},${quoteScriptString(val)},"important")`
            : `e.style.setProperty(${quoteScriptString(prop)},${quoteScriptString(val)})`,
        );
      }
    }

    if (ops.attrs) {
      for (const [name, val] of ops.attrs) {
        if (MARKO_DEBUG) {
          stmts.push(
            `if(e.hasAttribute(${quoteScriptString(name)}))throw new Error(${quoteScriptString(`The attribute \`${name}\` is already set on \`<portal=${JSON.stringify(ops.target)}>\`.`)} )`,
          );
        }
        stmts.push(
          `e.setAttribute(${quoteScriptString(name)},${quoteScriptString(val)})`,
        );
      }
    }

    if (ops.undo) {
      const undo: string[] = [];
      if (ops.classes)
        undo.push(
          `e.classList.remove(${ops.classes.map(quoteScriptString).join(",")})`,
        );
      if (ops.styles)
        for (const [prop] of ops.styles)
          undo.push(`e.style.removeProperty(${quoteScriptString(prop)})`);
      if (ops.attrs)
        for (const [attr] of ops.attrs)
          undo.push(`e.removeAttribute(${quoteScriptString(attr)})`);
      stmts.push(
        `((${runtimePrefix}.d||={})${toAccess(ops.owner!)}||=[]).push(()=>{${undo.join(";")}})`,
      );
    }
    if (ops.refs)
      stmts.push(`(${runtimePrefix}.r||=[]).push(${ops.refs.slice(1)})`);

    let snippet: string;
    const check = MARKO_DEBUG
      ? `if(!e)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(ops.target)} did not match any element in the document.`)});`
      : "";
    if (
      async &&
      ops.target !== "html" &&
      ops.target !== "head" &&
      ops.target !== "body"
    ) {
      state.retryPortals = true;
      // A placeholder or caught owner may be gone before the retry.
      const live = ops.undo
        ? `${runtimePrefix}.d?.[${quoteScriptString(ops.owner!)}]!==null&&`
        : "";
      snippet = `((f,e=${targetCode})=>e?f(e):(${portalRetries(state)}||=[]).push(()=>${live}f(${targetCode})))(e=>{${check}${stmts.join(";")}})`;
    } else if (MARKO_DEBUG) {
      snippet = `((e=${targetCode})=>{${check}${stmts.join(";")}})()`;
    } else if (!ops.refs && stmts.length === 1) {
      snippet = targetCode + stmts[0].slice(1);
    } else {
      snippet = `((e=${targetCode})=>(${stmts.join(",")}))()`;
    }

    result = result ? result + ";" + snippet : snippet;
  }
  return result;
}

export function mergePortalUndo(
  dest: Set<string> | undefined,
  src: Map<string, PortalOps> | undefined,
) {
  if (src)
    for (const ops of src.values()) {
      if (ops.owner && (ops.classes || ops.styles || ops.attrs)) {
        ops.undo = true;
        (dest ||= new Set()).add(ops.owner);
      }
    }
  return dest;
}

export function serializePortalUndo(
  ids: Set<string> | undefined,
  runtimePrefix: string,
  placeholder?: string,
) {
  let result = "";
  if (placeholder) {
    const key = toAccess(
      toObjectKey(AccessorProp.PlaceholderBranch + placeholder),
    );
    result += `u${key}?.forEach(f=>f());u${key}=null;`;
  }
  if (ids)
    for (const id of ids) {
      const key = toAccess(id);
      result += `u${key}?.forEach(f=>f());u${key}=null;`;
    }
  return result && `((u=${runtimePrefix}.d||={})=>{${result}})()`;
}

export function serializePortalBodyUndo(
  runtimePrefix: string,
  ids: string[] | undefined,
): string {
  if (!ids) return "";
  if (ids.length === 1) {
    const id = ids[0];
    return `((a=${runtimePrefix}.l[${quoteScriptString("^" + id)}],b=${runtimePrefix}.l${toAccess(id)},d=document.createElement("t"),n)=>{for(;a&&a!=b;a=n)n=a.nextSibling,d.append(a);b&&d.append(b)})()`;
  }
  return `((l=${runtimePrefix}.l,d=document.createElement("t"),a,b,n)=>{for(const i of ${quoteScriptString(ids.join(" "))}.split(" ")){for(a=l["^"+i],b=l[i];a&&a!=b;a=n)n=a.nextSibling,d.append(a);b&&d.append(b)}})()`;
}

function assertAvailable(
  ops: PortalOps,
  kind: "class" | "style property" | "attribute",
  name: string,
) {
  if (
    kind === "class"
      ? ops.classes?.includes(name)
      : (kind === "attribute" ? ops.attrs : ops.styles)?.some(
          ([key]) => key === name,
        )
  ) {
    throw new Error(
      `The ${kind} \`${name}\` is already set on \`<portal=${JSON.stringify(ops.target)}>\` by another \`<portal>\`.`,
    );
  }
}

function addPortalClasses(target: string, tokens: string[]) {
  const ops = getOps(target);
  if (MARKO_DEBUG)
    for (const name of tokens) assertAvailable(ops, "class", name);
  ops.classes = concat(ops.classes, tokens);
}

export const _portal_class_item = /*@__PURE__*/ withPortals(
  function _portal_class_item(
    target: unknown,
    names: string,
    value: unknown,
  ): 0 | 1 {
    if (MARKO_DEBUG) {
      assertValidPortalTarget(target);
    }
    if (!value) return 0;
    const tokens = names.split(/\s+/).filter(Boolean);
    if (!tokens.length) return 0;
    addPortalClasses(target as string, tokens);
    return 1;
  },
);

export const _portal_class = /*@__PURE__*/ withPortals(function _portal_class(
  target: unknown,
  value: unknown,
): string {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertUniqueClassNames(value);
  }
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  if (!str) return "";
  const tokens = str.split(/\s+/).filter(Boolean);
  if (!tokens.length) return "";
  addPortalClasses(target as string, tokens);
  return tokens.join(" ");
});

export const _portal_style_item = /*@__PURE__*/ withPortals(
  function _portal_style_item(
    target: unknown,
    prop: string,
    value: unknown,
  ): 0 | 1 {
    if (MARKO_DEBUG) {
      assertValidPortalTarget(target);
    }
    if (!(value || value === 0)) return 0;
    const ops = getOps(target as string);
    if (MARKO_DEBUG) assertAvailable(ops, "style property", prop);
    (ops.styles ||= []).push([prop, value + ""]);
    return 1;
  },
);

export const _portal_style = /*@__PURE__*/ withPortals(function _portal_style(
  target: unknown,
  value: unknown,
): string {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertUniqueStyleProperties(value);
  }
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  if (!str) return "";
  const decls = parseStyleDecls(str);
  if (!decls.size) return "";
  const ops = getOps(target as string);
  const styles = (ops.styles ||= []);
  for (const entry of decls) {
    if (MARKO_DEBUG) assertAvailable(ops, "style property", entry[0]);
    styles.push(entry);
  }
  return str;
});

export const _portal_attr = /*@__PURE__*/ withPortals(function _portal_attr(
  target: unknown,
  name: string,
  value: unknown,
): 0 | 1 {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertValidAttrValue(name, value);
  }
  if (!isNotNullishOrFalse(value)) return 0;
  const ops = getOps(target as string);
  if (MARKO_DEBUG) assertAvailable(ops, "attribute", name);
  (ops.attrs ||= []).push([name, value === true ? "" : value + ""]);
  return 1;
});

export const _portal_resume = /*@__PURE__*/ withPortals(function _portal_resume(
  scopeId: number,
  registryId: string | 0,
  hasWork: unknown,
  scopeProps?: PartialScope,
  writeForUpdate?: unknown,
  targetKey?: string,
) {
  const { state } = $chunk.boundary;
  _portal_anchor(state);
  const ph = getContext(kInPlaceholder) as Chunk["placeholder"] | undefined;
  const removable = ph
    ? ph.removable ||
      !!writeForUpdate ||
      getContext(kBranchId) !== ph.placeholderBranchId
    : isInResumedBranch() || !!state.embedState;
  let nonEmpty: PartialScope | undefined;
  if (scopeProps && hasWork) {
    for (const k in scopeProps) {
      if (k === targetKey && ((removable && registryId) || writeForUpdate)) {
        const selector = scopeProps[k] as string;
        if (MARKO_DEBUG) assertValidPortalTarget(selector);
        // Capture the match before applying anything that can invalidate it.
        // A scope payload closes over the element, even if JS loads much later.
        const ops = getOps(selector);
        ops.refs =
          (ops.refs || "") +
          `,_=>[${scopeId},{${toObjectKey(k)}:[${quoteScriptString(selector)},e]}]`;
        state.needsWalkerRuntime = true;
      } else if (scopeProps[k]) (nonEmpty ||= {})[k] = scopeProps[k];
    }
  }
  const entry = $chunk.portals?.entry;
  if (entry) $chunk.portals!.entry = undefined;
  if (removable && registryId && (hasWork || writeForUpdate)) {
    if (entry) entry.owner = scopeId + "";
    if (nonEmpty) _scope(scopeId, nonEmpty);
    _resume_branch(scopeId);
    _script(scopeId, registryId);
  } else if (writeForUpdate && nonEmpty) {
    _scope(scopeId, nonEmpty);
  }
});

export const _portal_body = /*@__PURE__*/ withPortals(function _portal_body(
  target: unknown,
  content: () => void,
  scopeId?: number,
  accessor?: Accessor,
  dynamicTarget?: 1 | 0,
) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target, true);
    if (getContext(kInShow)) {
      throw new Error(
        `A \`<portal>\` with body content cannot be rendered inside \`<show>\`. Use \`<if>\` instead.`,
      );
    }
  }
  const chunk = $chunk;
  const { boundary } = chunk;
  const { state } = boundary;
  const portalChunk = new Chunk(boundary, null, chunk.context, chunk.channel);
  portalChunk.portalTarget = target as string;
  portalChunk.reorderBranch = (chunk.context?.[kBranchId] as number) || 0;
  const ph = chunk.context?.[kInPlaceholder] as
    | Chunk["placeholder"]
    | undefined;
  const inPlaceholder = !!ph;
  if (inPlaceholder) state.captureContext(portalChunk);

  const removable = ph
    ? ph.removable || getContext(kBranchId) !== ph.placeholderBranchId
    : isInResumedBranch() || state.embedState;
  if (scopeId !== undefined && (dynamicTarget || removable)) {
    _portal_anchor(state);
    const branchId = _scope_id();
    portalChunk.render(() =>
      withContext(kInPortalBody, true, () => {
        $chunk.writeHTML(state.mark(ResumeSymbol.BranchStart, ""));
        withBranchId(branchId, content);
        $chunk.writeHTML(
          state.mark(
            ResumeSymbol.BranchEnd,
            scopeId + " " + accessor + " " + branchId,
          ),
        );
        if (removable) _script(branchId, PORTAL_BRANCH_REGISTER_ID);
        else portalChunk.portalWalk = state.needsWalkerRuntime = true;
      }),
    );
  } else {
    // Only markers produced inside this body require the walker. An unrelated
    // interactive sibling must not promote inert content to a streaming hole.
    const needsWalker = state.needsWalkerRuntime;
    state.needsWalkerRuntime = false;
    try {
      portalChunk.render(() => withContext(kInPortalBody, true, content));
    } finally {
      if (state.needsWalkerRuntime) portalChunk.portalWalk = true;
      else state.needsWalkerRuntime = needsWalker;
    }
  }

  const portals = (chunk.portals ||= new PortalWrites());
  portals.bodies = push(portals.bodies, portalChunk);
  // Synchronous nested writes share the enclosing portal's lifetime. In
  // particular, a placeholder must apply them before its body resolves.
  if (portalChunk.portals) {
    mergePortals(portals, portalChunk.portals);
    portalChunk.portals = undefined;
  }
});

export function _portal_anchor(state = $chunk.boundary.state) {
  if (state.embedState === 1 && !getContext(kInPortalBody)) {
    state.embedState = 2;
    state.needsWalkerRuntime = true;
    $chunk.writeHTML(state.mark(ResumeSymbol.ReorderStart, ""));
  }
}
