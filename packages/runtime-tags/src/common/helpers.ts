import { RendererProp } from "./accessor.debug";

export const invalidNativeAttrNameReg = /^[^a-z_]|[^a-z0-9._:-]/i;
export const invalidAttrNameReg = /^[^a-z_$]|[^a-z0-9._:-]/i;
// Class names one space apart, as the client splits a toggled class.
export const classNamesReg = /^\S+(?: \S+)*$/;
const knownWrongAttrs: Record<string, string> = {
  className: "class",
  classList: "class",
  htmlFor: "for",
  acceptCharset: "accept-charset",
  httpEquiv: "http-equiv",
  defaultValue: "value",
  defaultChecked: "checked",
  dangerouslySetInnerHTML: "$!{html}",
  key: "<for by>",
  ref: "<tag/ref>",
  "v-if": "<if>",
  "v-else": "<else>",
  "v-else-if": "<else if>",
  "v-for": "<for>",
  "v-show": "<if>",
  "v-model": "value:=state",
  "v-bind": "...attrs",
  "v-html": "$!{html}",
  "v-text": "${text}",
};

export function getWrongAttrSuggestion(name: string): string | undefined {
  if (Object.hasOwn(knownWrongAttrs, name)) return knownWrongAttrs[name];

  const colon = name.indexOf(":");
  if (colon > 0) {
    const rest = name.slice(colon + 1);
    switch (name.slice(0, colon)) {
      case "class":
        return `class={ ${rest}: condition }`;
      case "style":
        return `style={ ${rest}: value }`;
      case "on":
      case "v-on":
        return `on${rest.charAt(0).toUpperCase()}${rest.slice(1)}`;
      case "bind":
      case "v-model":
        return `${rest}:=state`;
      case "v-bind":
        return rest;
    }
  }
}

export function _call<T>(fn: (v: T) => unknown, v: T): T {
  fn(v);
  return v;
}

export function stringifyClassEntry(name: string, value: unknown) {
  return value ? name : "";
}

const warnedStyleKeys = MARKO_DEBUG ? new Set<string>() : undefined;
export function stringifyStyleEntry(name: string, value: unknown) {
  if (MARKO_DEBUG && !warnedStyleKeys!.has(name)) {
    const kebabName = getKebabStyleKey(name);
    if (kebabName) {
      // Runtime counterpart to the compile-time check, for dynamic style objects.
      warnedStyleKeys!.add(name);
      console.warn(
        `\`${name}\` is not a CSS property name, \`style\` keys are written as-is. Use \`${kebabName}\`.`,
      );
    }
  }
  // `NaN`/`0n` fail the falsiness check below (only numeric 0 is
  // special-cased), silently dropping the whole declaration.
  if (
    MARKO_DEBUG &&
    (value !== value || (typeof value === "bigint" && !value))
  ) {
    console.warn(
      `The \`${name}\` style value \`${value !== value ? "NaN" : "0n"}\` drops the declaration; convert it to a string or number to render it.`,
    );
  }
  // Escape `;`/`\` in name and value so neither can inject another declaration
  // (SSR); other chars aren't structural in a style attribute. `width:0` renders.
  return value || value === 0
    ? escapeStyleAttr(name) + ":" + escapeStyleAttr(value + "")
    : "";
}

export function getKebabStyleKey(name: string) {
  if (!name.includes("-") && /[a-z][A-Z]/.test(name)) {
    return name
      .replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())
      .replace(/^(?:webkit|moz|ms)-/, "-$&");
  }
}

const unsafeStyleAttrReg = /[\\;]/g;
const replaceUnsafeStyleAttr = (c: string) => (c === ";" ? "\\3B " : "\\\\");
function escapeStyleAttr(str: string) {
  return unsafeStyleAttrReg.test(str)
    ? str.replace(unsafeStyleAttrReg, replaceUnsafeStyleAttr)
    : str;
}

export function escapeStyleValue(str: string) {
  let closers = "";
  // `;` and `{` are hex escaped so escaped values never contain them raw, which
  // `_style_rule_item` relies on: a raw `{` opens a rule and a raw `;` ends a declaration.
  const result = str.replace(/[\\"'{};<>]|\/(?=\*)/g, (c) =>
    c === "<" ? "\\3C " : c === ";" ? "\\3B " : c === "{" ? "\\7B " : "\\" + c,
  );
  for (const c of result) {
    if (c === "(") closers = ")" + closers;
    else if (c === "[") closers = "]" + closers;
    else if (c === closers[0]) closers = closers.slice(1);
  }
  return result + closers;
}

export function toDelimitedString(
  val: unknown,
  delimiter: string,
  stringify: (n: string, v: unknown) => string | undefined,
): string {
  let str = "";
  let sep = "";
  let part: string | undefined;
  if (val) {
    if (typeof val !== "object") {
      str += val;
    } else if (Array.isArray(val)) {
      for (const v of val) {
        part = toDelimitedString(v, delimiter, stringify);
        if (part) {
          str += sep + part;
          sep = delimiter;
        }
      }
    } else {
      for (const name in val as Record<string, unknown>) {
        part = stringify(name, (val as Record<string, unknown>)[name]);
        if (part) {
          str += sep + part;
          sep = delimiter;
        }
      }
    }
  }
  return str;
}

// The first name a group shares with an earlier group; a group may repeat its own.
export function findRepeatedName<T>(groups: T[][]) {
  const written = new Set<T>();
  for (const names of groups) {
    for (const name of names) {
      if (written.has(name)) return name;
    }
    for (const name of names) written.add(name);
  }
}

// The property each declaration of a `style` value sets; a `;` or `:` inside
// quotes, an escape or parentheses is part of a value.
export function getStyleProperties(declarations: string) {
  const properties: string[] = [];
  let depth = 0;
  let start = 0;
  for (const { 0: token, index } of declarations.matchAll(styleTokenReg)) {
    if (token === "(") {
      depth++;
    } else if (token === ")") {
      depth--;
    } else if (!depth) {
      if (token === ";") {
        start = index + 1;
      } else if (token === ":" && start >= 0) {
        properties.push(declarations.slice(start, index).trim());
        start = -1;
      }
    }
  }
  return properties;
}

const styleTokenReg =
  /\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"?|'(?:\\[\s\S]|[^'\\])*'?|[():;]/g;

export const IMPORTANT_REG = /\s*!important\s*$/i;
export const SIMPLE_ID_REG = /^#[a-zA-Z_][a-zA-Z0-9_-]*$/;

// One string may repeat a property. Keep the final value for that name,
// just as we do when diffing an opaque style update on the client.
export function parseStyleDecls(declarations: string) {
  const result = new Map<string, string>();
  let depth = 0;
  let start = 0;
  let colon = -1;
  for (const { 0: token, index } of declarations.matchAll(styleTokenReg)) {
    if (token === "(") {
      depth++;
    } else if (token === ")") {
      depth--;
    } else if (!depth) {
      if (token === ";") {
        if (colon >= 0) {
          const prop = declarations.slice(start, colon).trim();
          const val = declarations.slice(colon + 1, index).trim();
          if (prop && val) result.set(prop, val);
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
    if (prop && val) result.set(prop, val);
  }
  return result;
}

// The runtime lowercases event names, but the types accept only the exact DOM
// camelCase spelling (eg `onKeyDown`) — deliberate; type-check flags the rest.
export function isEventHandler(name: string): name is `on${string}` {
  return /^on[A-Z-]/.test(name);
}
export function getEventType(name: `on${string}`) {
  return name[2] === "-" ? name.slice(3) : name.slice(2).toLowerCase();
}

export function hasKeys(obj: object) {
  for (const _ in obj) return true;
  return false;
}

export function isNullishOrFalse(value: unknown) {
  return value == null || value === false;
}

export function isNotNullishOrFalse(value: unknown) {
  return value != null && value !== false;
}

export function isPromise(value: unknown): value is Promise<unknown> {
  return (
    value != null && typeof (value as Promise<unknown>).then === "function"
  );
}

// Class API interop latch: only the compat layer sets it, so bundles without it
// fold away telling Tags renderers from Class values.
export let classAPIRenderer:
  | undefined
  | (<Renderer>(value: unknown) => Renderer | undefined);

export function setClassAPIRenderer(
  render: NonNullable<typeof classAPIRenderer>,
) {
  classAPIRenderer = render;
}

export function normalizeDynamicRenderer<Renderer>(
  value: any,
): Renderer | string | undefined {
  if (value) {
    if (typeof value === "string") return value;
    const normalized = value.content || value.default || value;
    if (
      MARKO_DEBUG &&
      typeof normalized !== "object" &&
      typeof normalized !== "function"
    ) {
      throw new Error(
        `A dynamic tag must be a string tag name (like \`"div"\`) or a Marko template/component, but received ${
          normalized === value
            ? `a ${typeof value}`
            : `an object whose \`content\` or \`default\` is a ${typeof normalized}`
        }.`,
      );
    }
    // The compat layer decides first, since Class data may carry the id key.
    if (classAPIRenderer) {
      const renderer = classAPIRenderer<Renderer>(normalized);
      if (renderer || !MARKO_DEBUG) return renderer;
    } else if (RendererProp.Id in normalized) {
      return normalized;
    }
    if (MARKO_DEBUG && value.content) {
      throw new Error(
        `A dynamic tag must be a string tag name (like \`"div"\`) or a Marko template/component, but received an object whose \`content\` is not a template/component.`,
      );
    }
    // Any other truthy non-renderer (a bare object/function or a non-renderer
    // `.default`) renders body-only by design, e.g. `<${navigator}>x</>`.
  }
}

/*
  This opaque function decodes scope accessors that are encoded as integers in
  the range 0 <= n <= 34657. Encoded numbers are decoded to a base-36 string
  where the first character is guaranteed to be a lowercase letter and
  subsequent characters are lowercase letters or numeric digits.

  It works by checking the input against 3 ranges, offsetting it by the number
  of base-36 outputs which are invalid identifiers and converting that value to
  a base-36 string:

      Range                       Offset                  Decoded
      ---------------------------------------------------------------
      [0, 26)                     10                      a ... z
      [ , 26 + 26*36)             10*36 - 26              a0 ... zz
      [ , 26 + 26*36 + 26*36*36)  10*36*36 - 26*36 - 26   a00 ... zzz
*/
export const decodeAccessor = (num: number): string =>
  (num + (num < 26 ? 10 : num < 962 ? 334 : 11998)).toString(36);

// Branch (control flow) support latch. A `let` written only by
// `withBranches` folds away with it, dropping guarded branch handling from
// bundles without branches; an object property would defeat that analysis.
export let branchesEnabled: undefined | 1;

export function withBranches<T>(runtime?: T) {
  branchesEnabled = 1;
  return runtime as T;
}

// Dynamic html support latch, same idea: only `_html` writes it, so resume's
// html range handling folds out of bundles without unescaped placeholders.
export let dynamicHtmlEnabled: undefined | 1;

export function withDynamicHtml<T>(runtime: T) {
  dynamicHtmlEnabled = 1;
  return runtime;
}
