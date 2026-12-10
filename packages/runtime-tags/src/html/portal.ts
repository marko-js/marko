import {
  assertPortalElement,
  assertUniqueClassNames,
  assertUniqueStyleProperties,
  assertValidAttrValue,
  assertValidPortalTarget,
} from "../common/errors";
import {
  isNotNullishOrFalse,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../common/helpers";
import { PORTAL_BRANCH_REGISTER_ID } from "../common/meta";
import { type Accessor, ResumeSymbol } from "../common/types";
import { _escape_script } from "./content";
import {
  $chunk,
  _resume_branch,
  _scope_id,
  _script,
  Chunk,
  isInResumedBranch,
  kBranchId,
  withBranchId,
} from "./writer";

export interface PortalOps {
  target: string;
  classes?: string[];
  styles?: [prop: string, val: string][];
  attrs?: [name: string, val: string][];
}

const SIMPLE_ID_REG = /^#[a-zA-Z0-9_-]+$/;
const IMPORTANT_REG = /\s*!important\s*$/i;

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
        (destOps.classes ||= []).push(...srcOps.classes);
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
        (destOps.styles ||= []).push(...srcOps.styles);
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
        (destOps.attrs ||= []).push(...srcOps.attrs);
      }
    }
  }
  return dest;
}

export function serializePortalOps(map: Map<string, PortalOps>): string {
  let result = "";
  for (const ops of map.values()) {
    const stmts: string[] = [];
    const targetCode = portalTargetExpr(ops.target);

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

    if (!stmts.length) continue;

    let snippet: string;
    if (MARKO_DEBUG) {
      const check = `if(!e)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(ops.target)} did not match any element in the document.`)});`;
      snippet = `((e=${targetCode})=>{${check}${stmts.join(";")}})()`;
    } else if (stmts.length === 1) {
      snippet = targetCode + stmts[0].slice(1);
    } else {
      snippet = `((e=${targetCode})=>(${stmts.join(",")}))()`;
    }

    result = result ? result + ";" + snippet : snippet;
  }
  return result;
}

export function _portal_class(target: unknown, value: unknown) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertUniqueClassNames(value);
  }
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  if (!str) return;
  const ops = getOps(target as string);
  const tokens = str.split(/\s+/).filter(Boolean);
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

export function _portal_style_item(
  target: unknown,
  prop: string,
  value: unknown,
) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
  }
  if (!(value || value === 0)) return;
  const ops = getOps(target as string);
  if (MARKO_DEBUG && ops.styles?.some(([p]) => p === prop)) {
    throw new Error(
      `The style property \`${prop}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
    );
  }
  (ops.styles ||= []).push([prop, value + ""]);
}

export function _portal_style(target: unknown, value: unknown) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertUniqueStyleProperties(value);
  }
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  if (!str) return;
  const ops = getOps(target as string);
  const styles = (ops.styles ||= []);
  for (const [prop, val] of parseStyleDecls(str)) {
    if (MARKO_DEBUG && styles.some(([p]) => p === prop)) {
      throw new Error(
        `The style property \`${prop}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
      );
    }
    styles.push([prop, val]);
  }
}

export function _portal_attr(target: unknown, name: string, value: unknown) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
    assertValidAttrValue(name, value);
  }
  if (!isNotNullishOrFalse(value)) return;
  const ops = getOps(target as string);
  if (MARKO_DEBUG && ops.attrs?.some(([a]) => a === name)) {
    throw new Error(
      `The attribute \`${name}\` is already set on \`<portal=${JSON.stringify(target)}>\` by another \`<portal>\`.`,
    );
  }
  (ops.attrs ||= []).push([name, value === true ? "" : value + ""]);
}

export function _portal_resume(
  scopeId: number,
  registryId: string,
  always?: 1,
) {
  if (always || isInResumedBranch()) {
    _resume_branch(scopeId);
    _script(scopeId, registryId);
  }
}

export function _portal_body(
  target: unknown,
  content: () => void,
  scopeId?: number,
  accessor?: Accessor,
  dynamicTarget?: 1,
) {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target, true);
  }
  const chunk = $chunk;
  const { boundary } = chunk;
  const { state } = boundary;
  const portalChunk = new Chunk(boundary, null, chunk.context, chunk.channel);
  portalChunk.portalTarget = target as string;
  portalChunk.reorderBranch = (chunk.context?.[kBranchId] as number) || 0;

  if (scopeId !== undefined && (dynamicTarget || isInResumedBranch())) {
    const branchId = _scope_id();
    portalChunk.render(() => {
      $chunk.writeHTML(state.mark(ResumeSymbol.BranchStart, ""));
      withBranchId(branchId, content);
      $chunk.writeHTML(
        state.mark(
          ResumeSymbol.BranchEnd,
          scopeId + " " + accessor + " " + branchId,
        ),
      );
      _script(branchId, PORTAL_BRANCH_REGISTER_ID);
    });
  } else {
    portalChunk.render(content);
  }

  (chunk.portalBodies ||= []).push(portalChunk);
}

// Unused in SSR (kept for type parity with client assert if needed).
export { assertPortalElement };

const styleDeclTokenReg =
  /\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"?|'(?:\\[\s\S]|[^'\\])*'?|[():;]/g;
function parseStyleDecls(declarations: string): [string, string][] {
  const result: [string, string][] = [];
  let depth = 0;
  let start = 0;
  let colon = -1;
  for (const { 0: token, index } of declarations.matchAll(styleDeclTokenReg)) {
    if (token === "(") {
      depth++;
    } else if (token === ")") {
      depth--;
    } else if (!depth) {
      if (token === ";") {
        if (colon >= 0) {
          const prop = declarations.slice(start, colon).trim();
          const val = declarations.slice(colon + 1, index).trim();
          if (prop && val) result.push([prop, val]);
          colon = -1;
        }
        start = index + 1;
      } else if (token === ":" && colon < 0) {
        colon = index;
      }
    }
  }
  if (colon >= 0) {
    const prop = declarations.slice(start, colon).trim();
    const val = declarations.slice(colon + 1).trim();
    if (prop && val) result.push([prop, val]);
  }
  return result;
}
