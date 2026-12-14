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
import { concat, push } from "../common/opt";
import { type Accessor, AccessorProp, ResumeSymbol } from "../common/types";
import { _escape_script } from "./content";
import { toAccess } from "./serializer";
import {
  $chunk,
  _resume_branch,
  _scope,
  _scope_id,
  _script,
  Chunk,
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
  const map = ($chunk.portals ||= new Map());
  // A streamed owner must be independently dismissible. A scope can own
  // several portals but their lifetime ends together.
  if ($chunk.boundary.withinCatch || getContext(kInPlaceholder)) {
    if ($chunk.portalEntry) return $chunk.portalEntry;
    const owner = $chunk.boundary.state.nextReorderId();
    const entry = ($chunk.portalEntry = { target, owner });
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
      if (srcOps.classes) {
        if (MARKO_DEBUG && destOps.classes) {
          for (const c of srcOps.classes) {
            if (destOps.classes.includes(c)) {
              throw new Error(
                `The class \`${c}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
              );
            }
          }
        }
        destOps.classes = concat(
          destOps.classes,
          srcOps.classes,
        ) as typeof srcOps.classes;
      }
      if (srcOps.styles) {
        if (MARKO_DEBUG && destOps.styles) {
          for (const [p] of srcOps.styles) {
            if (destOps.styles.some(([dp]) => dp === p)) {
              throw new Error(
                `The style property \`${p}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
              );
            }
          }
        }
        destOps.styles = concat(
          destOps.styles,
          srcOps.styles,
        ) as typeof srcOps.styles;
      }
      if (srcOps.attrs) {
        if (MARKO_DEBUG && destOps.attrs) {
          for (const [a] of srcOps.attrs) {
            if (destOps.attrs.some(([da]) => da === a)) {
              throw new Error(
                `The attribute \`${a}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
              );
            }
          }
        }
        destOps.attrs = concat(
          destOps.attrs,
          srcOps.attrs,
        ) as typeof srcOps.attrs;
      }
    }
  }
  return dest;
}

export function serializePortalOps(
  map: Map<string, PortalOps>,
  state: State,
  selectors?: Map<string, string>,
): string {
  const { runtimePrefix } = state;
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
      if (ops.classes) stmts.push('e["0c"]||=Array.from(e.classList)');
      if (ops.styles) stmts.push('e["0s"]||=Array.from(e.style)');
      if (state.hasSpread)
        stmts.push('e["0a"]||=new Set(e.getAttributeNames())');
    }

    if (ops.classes?.length) {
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

    if (ops.styles?.length) {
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

    if (ops.attrs?.length) {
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
    if (!stmts.length) continue;

    let snippet: string;
    if (MARKO_DEBUG) {
      const check = `if(!e)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(ops.target)} did not match any element in the document.`)});`;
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
      quoteScriptString(AccessorProp.PlaceholderBranch + placeholder),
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
  ids: string[],
): string {
  if (!ids.length) return "";
  if (ids.length === 1) {
    const id = ids[0];
    return `((a=${runtimePrefix}.l[${quoteScriptString("^" + id)}],b=${runtimePrefix}.l${toAccess(id)},d=document.createElement("t"),n)=>{for(;a&&a!=b;a=n)n=a.nextSibling,d.append(a);b&&d.append(b)})()`;
  }
  return `((l=${runtimePrefix}.l,d=document.createElement("t"),a,b,n)=>{for(const i of ${quoteScriptString(ids.join(" "))}.split(" ")){for(a=l["^"+i],b=l[i];a&&a!=b;a=n)n=a.nextSibling,d.append(a);b&&d.append(b)}})()`;
}

function addPortalClasses(target: string, tokens: string[]) {
  const ops = getOps(target);
  if (MARKO_DEBUG && ops.classes) {
    for (const c of tokens) {
      if (ops.classes.includes(c)) {
        throw new Error(
          `The class \`${c}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
        );
      }
    }
  }
  (ops.classes ||= []).push(...tokens);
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
    if (MARKO_DEBUG && ops.styles?.some(([p]) => p === prop)) {
      throw new Error(
        `The style property \`${prop}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
      );
    }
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
  if (!decls.length) return "";
  const ops = getOps(target as string);
  const styles = (ops.styles ||= []);
  for (const [prop, val] of decls) {
    if (MARKO_DEBUG && styles.some(([p]) => p === prop)) {
      throw new Error(
        `The style property \`${prop}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
      );
    }
    styles.push([prop, val]);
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
  if (MARKO_DEBUG && ops.attrs?.some(([a]) => a === name)) {
    throw new Error(
      `The attribute \`${name}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
    );
  }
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
  const ph = getContext(kInPlaceholder) as
    | { branchId: number; dyn: boolean; removable: boolean }
    | undefined;
  const removable = ph
    ? ph.removable || !!writeForUpdate || getContext(kBranchId) !== ph.branchId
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
          `,_=>[${scopeId},{${quoteScriptString(k)}:[${quoteScriptString(selector)},e]}]`;
        state.needsWalkerRuntime = true;
      } else if (scopeProps[k]) (nonEmpty ||= {})[k] = scopeProps[k];
    }
  }
  const entry = $chunk.portalEntry;
  $chunk.portalEntry = undefined;
  if (removable && registryId && (hasWork || writeForUpdate)) {
    if (entry) entry.owner = scopeId + "";
    if (ph) ph.dyn = true;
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
    | { branchId: number; dyn: boolean; removable: boolean }
    | undefined;
  const inPlaceholder = !!ph;
  if (inPlaceholder) state.captureContext(portalChunk);

  const removable = ph
    ? ph.removable || getContext(kBranchId) !== ph.branchId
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

  chunk.portalBodies = push(chunk.portalBodies, portalChunk);
  // A synchronous nested portal appends immediately after its parent.
  if (portalChunk.portalBodies) {
    chunk.portalBodies = concat(chunk.portalBodies, portalChunk.portalBodies);
    portalChunk.portalBodies = null;
  }
});

export function _portal_anchor(state = $chunk.boundary.state) {
  if (state.embedState === 1 && !getContext(kInPortalBody)) {
    state.embedState = 2;
    state.needsWalkerRuntime = true;
    $chunk.writeHTML(state.mark(ResumeSymbol.ReorderStart, ""));
  }
}
