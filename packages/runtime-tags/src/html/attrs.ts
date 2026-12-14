import {
  assertExclusiveAttrs,
  assertHandlerIsFunction,
  assertNoValueBindingOnCheckable,
  assertUniqueClassNames,
  assertUniqueStyleProperties,
  assertValidAttrName,
  assertValidAttrValue,
} from "../common/errors";
import {
  getEventType,
  isEventHandler,
  isNotNullishOrFalse,
  isNullishOrFalse,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../common/helpers";
import { type Accessor, AccessorPrefix, ControlledType } from "../common/types";
import { _escape } from "./content";
import { portalsEnabled } from "./portal";
import { setDebugSlotName } from "./serializer";
import type { ServerRenderer } from "./template";
import {
  $chunk,
  _attr_content,
  _html,
  _id,
  _scope,
  getContext,
  getState,
  withContext,
} from "./writer";

export function _attr_class(value: unknown) {
  if (MARKO_DEBUG) {
    assertUniqueClassNames(value);
  }
  return stringAttr(
    "class",
    toDelimitedString(value, " ", stringifyClassEntry),
  );
}

export function _attr_style(value: unknown) {
  if (MARKO_DEBUG) {
    assertUniqueStyleProperties(value);
  }
  return stringAttr(
    "style",
    toDelimitedString(value, ";", stringifyStyleEntry),
  );
}

export function _attr_option_value(value: unknown) {
  const valueAttr = _attr("value", value);
  const selectedValue = getContext(kSelectedValue);
  if (
    selectedValue !== undefined &&
    normalizedValueMatches(selectedValue, value)
  ) {
    if (MARKO_DEBUG) {
      (getContext(kSelectedValueMatched) as Set<string> | undefined)?.add(
        normalizeStrAttrValue(value),
      );
    }
    return valueAttr + " selected";
  }
  return valueAttr;
}

const kSelectedValue = Symbol("selectedValue");
const kSelectedValueMatched = Symbol("selectedValueMatched");
export function _attr_select_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  content?: () => void,
  serializeType?: 1,
) {
  if (valueChange) {
    writeControlledScope(
      ControlledType.SelectValue,
      scopeId,
      nodeAccessor,
      undefined,
      valueChange,
      serializeType,
    );
  }

  if (content) {
    // Normalize a nullish controlled value to "" so it is distinguishable from an
    // uncontrolled select (no context) and matches DOM's `normalizeStrProp`,
    // which selects a `value=""` option for `undefined`/`null` alike.
    const selectedValue = value ?? "";
    if (MARKO_DEBUG && valueChange) {
      // Checked when the sync content returns, so async-rendered options (eg
      // under `<await>`) can false-positive; accepted to keep the check simple.
      const matched = new Set<string>();
      withContext(kSelectedValue, selectedValue, () =>
        withContext(kSelectedValueMatched, matched, content),
      );
      if (
        (Array.isArray(value) ? value : [value]).some((v) => {
          const str = normalizeStrAttrValue(v);
          return str !== "" && !matched.has(str);
        })
      ) {
        console.error(
          "A controlled `<select>`'s `value` has no matching `<option>`:",
          value,
        );
      }
    } else {
      withContext(kSelectedValue, selectedValue, content);
    }
  }
}

// A spread without `value` or a `valueChange` handler leaves the select uncontrolled.
export function _attrs_select_value(
  scopeId: number,
  nodeAccessor: Accessor,
  data: Record<string, unknown>,
  content: () => void,
) {
  if (data && ("value" in data || data.valueChange)) {
    _attr_select_value(
      scopeId,
      nodeAccessor,
      data.value,
      data.valueChange,
      content,
      1,
    );
  } else {
    content();
  }
}

export function _attr_textarea_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  serializeType?: 1,
) {
  if (valueChange) {
    writeControlledScope(
      ControlledType.InputValue,
      scopeId,
      nodeAccessor,
      undefined,
      valueChange,
      serializeType,
    );
  }

  return _textarea_value(value);
}

// Unclaimed, nullish and false values render empty, so unlike `_attrs_select_value`
// this needs no `in` test; `?.` covers a lone `null`/`undefined` spread.
export function _attrs_textarea_value(
  scopeId: number,
  nodeAccessor: Accessor,
  data: Record<string, unknown>,
) {
  return _attr_textarea_value(
    scopeId,
    nodeAccessor,
    data?.value,
    data?.valueChange,
    1,
  );
}

// A textarea renders its value as text content, but coerces it like the `value=`
// attribute (and like `<input>`/the client) so SSR and CSR agree on non-strings.
export function _textarea_value(value: unknown) {
  const escaped = _escape(normalizeStrAttrValue(value));
  // The tokenizer drops one newline directly after the start tag, so a value
  // beginning with one needs a second to survive the round trip.
  return escaped[0] === "\n" ? "\n" + escaped : escaped;
}

export function _attr_input_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  serializeType?: 1,
) {
  if (valueChange) {
    writeControlledScope(
      ControlledType.InputValue,
      scopeId,
      nodeAccessor,
      undefined,
      valueChange,
      serializeType,
    );
  }
  return _attr("value", value);
}

export function _attr_input_checked(
  scopeId: number,
  nodeAccessor: Accessor,
  checked: unknown,
  checkedChange: unknown,
  serializeType?: 1,
) {
  if (checkedChange) {
    writeControlledScope(
      ControlledType.InputChecked,
      scopeId,
      nodeAccessor,
      undefined,
      checkedChange,
      serializeType,
    );
  }
  return isNotNullishOrFalse(checked) ? " checked" : "";
}

export function _attr_input_checkedValue(
  scopeId: number,
  nodeAccessor: Accessor,
  checkedValue: unknown,
  checkedValueChange: unknown,
  value: unknown,
  serializeType?: 1,
) {
  const valueAttr = _attr("value", value);
  if (checkedValueChange) {
    writeControlledScope(
      ControlledType.InputCheckedValue,
      scopeId,
      nodeAccessor,
      getCheckedValueRef(checkedValue),
      checkedValueChange,
      serializeType,
    );
  }

  return normalizedValueMatches(checkedValue, value)
    ? valueAttr + " checked"
    : valueAttr;
}

const checkedValuesRefs = new WeakMap<unknown[], []>();
function getCheckedValueRef(checkedValue: unknown) {
  if (Array.isArray(checkedValue)) {
    let ref = checkedValuesRefs.get(checkedValue);

    if (!ref) {
      ref = [];
      checkedValuesRefs.set(checkedValue, ref);
    }

    return ref;
  }
}

export function _attr_details_or_dialog_open(
  scopeId: number,
  nodeAccessor: Accessor,
  open: unknown,
  openChange: unknown,
  serializeType?: 1,
) {
  const normalizedOpen = isNotNullishOrFalse(open);
  if (openChange) {
    writeControlledScope(
      ControlledType.DetailsOrDialogOpen,
      scopeId,
      nodeAccessor,
      normalizedOpen || undefined,
      openChange,
      serializeType,
    );
  }

  return normalizedOpen ? " open" : "";
}

export function _attr_nonce() {
  return getState().nonceAttr;
}

export function _style_html(decls: string) {
  const id = _id();
  return `<style${_attr_nonce()} class=${id}>.${id}~*{${decls}}</style>`;
}

export function _attr(name: string, value: unknown) {
  return isNullishOrFalse(value) ? "" : stringifyAttr(name, value);
}

// `value && attr` / `|| attr` / `?? attr` with the literal side prebuilt as `attr`.
export function _attr_and(name: string, value: unknown, attr: string) {
  return value ? attr : _attr(name, value);
}

export function _attr_or(name: string, value: unknown, attr: string) {
  return value ? _attr(name, value) : attr;
}

export function _attr_nullish(name: string, value: unknown, attr: string) {
  return value == null ? attr : _attr(name, value);
}

export function _attrs(
  data: Record<string, unknown>,
  nodeAccessor: Accessor,
  scopeId: number,
  tagName: string,
) {
  let result = "";
  if (portalsEnabled && $chunk) getState().hasSpread = true;
  let skip = /[\s/>"'=]/;
  let events: Record<string, unknown> | undefined;
  // A lone `null`/`undefined`/`false` spread reaches here unwrapped; skip the
  // controllable switch (the attr loop below is a no-op on a nullish value).
  switch (data && tagName) {
    case "input":
      if (MARKO_DEBUG) {
        assertExclusiveAttrs(data);
      }

      if (data.checkedChange) {
        result += _attr_input_checked(
          scopeId,
          nodeAccessor,
          data.checked,
          data.checkedChange,
          1,
        );
        skip = /^checked(?:Value)?(?:Change)?$|[\s/>"'=]/;
      } else if ("checkedValue" in data || data.checkedValueChange) {
        result += _attr_input_checkedValue(
          scopeId,
          nodeAccessor,
          data.checkedValue,
          data.checkedValueChange,
          data.value,
          1,
        );
        skip = /^(?:value|checked(?:Value)?)(?:Change)?$|[\s/>"'=]/;
      } else if (data.valueChange) {
        if (MARKO_DEBUG) {
          assertNoValueBindingOnCheckable(data.type, data.valueChange);
        }
        result += _attr_input_value(
          scopeId,
          nodeAccessor,
          data.value,
          data.valueChange,
          1,
        );
        skip = /^value(?:Change)?$|[\s/>"'=]/;
      }
      break;
    case "select":
    case "textarea":
      if ("value" in data || data.valueChange) {
        skip = /^value(?:Change)?$|[\s/>"'=]/;
      }
      break;
    case "option":
      if ("value" in data) {
        result += _attr_option_value(data.value);
        skip = /^value$|[\s/>"'=]/;
      }
      break;
    case "details":
    case "dialog":
      if (data.openChange) {
        result += _attr_details_or_dialog_open(
          scopeId,
          nodeAccessor,
          data.open,
          data.openChange,
          1,
        );
        skip = /^open(?:Change)?$|[\s/>"'=]/;
      }
      break;
  }

  for (const name in data) {
    const value = data[name];

    switch (name) {
      case "class":
        result += _attr_class(value);
        break;
      case "style":
        result += _attr_style(value);
        break;
      default:
        if (MARKO_DEBUG && name) {
          assertValidAttrName(name);
        }

        if (
          name &&
          !(
            isNullishOrFalse(value) ||
            (name === "content" && tagName !== "meta") ||
            skip.test(name)
          )
        ) {
          if (isEventHandler(name)) {
            if (!events) {
              events = {};
              _scope(scopeId, {
                [AccessorPrefix.EventAttributes + nodeAccessor]: events,
              });
            }

            events[getEventType(name)] = value;
          } else {
            result += stringifyAttr(name, value);
          }
        }
        break;
    }
  }
  return result;
}

export function _attrs_content(
  data: Record<string, unknown>,
  nodeAccessor: Accessor,
  scopeId: number,
  tagName: string,
  markerGuard?: 1 | 0,
) {
  _html(`${_attrs(data, nodeAccessor, scopeId, tagName)}>`);
  _attr_content(
    nodeAccessor,
    scopeId,
    data?.content as ServerRenderer | undefined,
    markerGuard,
  );
}

export function _attrs_partial(
  data: Record<string, unknown>,
  skip: Record<string, 1>,
  nodeAccessor: Accessor,
  scopeId: number,
  tagName: string,
) {
  const partial: Partial<typeof data> = {};
  for (const name in data) {
    const key = isEventHandler(name) ? `on-${getEventType(name)}` : name;
    if (!skip[key]) partial[key] = data[name];
  }

  if (MARKO_DEBUG) {
    assertExclusiveAttrs({ ...data, ...skip });
  }

  return _attrs(partial, nodeAccessor, scopeId, tagName);
}

export function _attrs_partial_content(
  data: Record<string, unknown>,
  skip: Record<string, 1>,
  nodeAccessor: Accessor,
  scopeId: number,
  tagName: string,
  markerGuard?: 1 | 0,
) {
  _html(`${_attrs_partial(data, skip, nodeAccessor, scopeId, tagName)}>`);
  _attr_content(
    nodeAccessor,
    scopeId,
    data?.content as ServerRenderer | undefined,
    markerGuard,
  );
}

function writeControlledScope(
  type: ControlledType,
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  // Only the spread resume path (`_attrs_script`) reads the controlled `type`
  // back; typed controllables never do, so it is only serialized when requested.
  serializeType?: 1,
) {
  if (MARKO_DEBUG) {
    // Indexed by `ControlledType` so the error names the attribute the
    // author wrote, matching the client-side assertions in dom/controllable.ts.
    var handlerName = [
      "checkedChange",
      "checkedValueChange",
      "valueChange",
      "valueChange",
      "openChange",
    ][type]!;
    assertHandlerIsFunction(handlerName, valueChange);
  }

  const scope = _scope(
    scopeId,
    serializeType
      ? {
          [AccessorPrefix.ControlledType + nodeAccessor]: type,
          [AccessorPrefix.ControlledValue + nodeAccessor]: value,
          [AccessorPrefix.ControlledHandler + nodeAccessor]: valueChange,
        }
      : {
          [AccessorPrefix.ControlledValue + nodeAccessor]: value,
          [AccessorPrefix.ControlledHandler + nodeAccessor]: valueChange,
        },
  );

  if (MARKO_DEBUG) {
    setDebugSlotName(
      scope,
      AccessorPrefix.ControlledHandler + nodeAccessor,
      handlerName!,
    );
  }
}

function stringAttr(name: string, value: string) {
  return value && " " + name + attrAssignment(value);
}

function stringifyAttr(name: string, value: unknown) {
  if (MARKO_DEBUG) {
    assertValidAttrValue(name, value);
  }
  switch (typeof value) {
    case "string":
      return " " + name + attrAssignment(value);
    case "boolean":
      // Every attribute takes a boolean as presence, `data-*` and `aria-*` too:
      // `x=cond` adds or omits it; writing a value needs a string.
      return " " + name;
    case "number":
      return " " + name + "=" + value;
  }

  return " " + name + attrAssignment(value + "");
}

// A `&` only decodes before `#` or an ASCII letter (parsers accept even
// semicolon-less numeric and legacy named refs), so only those need escaping.
// `\r` must escape: the parser normalizes a raw CR/CRLF in a value to LF.
const singleQuoteAttrReplacements = /['\r]|&(?=[#a-zA-Z])/g;
const doubleQuoteAttrReplacements = /["\r]|&(?=[#a-zA-Z])/g;
// Quotes only what browsers need to read the value back; `=`, `<` and backticks
// parse fine unquoted, so validator conformance is traded for size.
const needsQuotedAttr = /["'>\s]|&[#a-zA-Z]|\/$/g;
export function attrAssignment(value: string) {
  return value
    ? needsQuotedAttr.test(value)
      ? value[needsQuotedAttr.lastIndex - 1] ===
        ((needsQuotedAttr.lastIndex = 0), '"')
        ? "='" + escapeSingleQuotedAttrValue(value) + "'"
        : '="' + escapeDoubleQuotedAttrValue(value) + '"'
      : "=" + value
    : "";
}

function escapeSingleQuotedAttrValue(value: string) {
  return singleQuoteAttrReplacements.test(value)
    ? value.replace(
        singleQuoteAttrReplacements,
        replaceUnsafeSingleQuoteAttrChar,
      )
    : value;
}

function replaceUnsafeSingleQuoteAttrChar(match: string) {
  return match === "'" ? "&#39;" : match === "\r" ? "&#13;" : "&amp;";
}

export function escapeDoubleQuotedAttrValue(value: string) {
  return doubleQuoteAttrReplacements.test(value)
    ? value.replace(
        doubleQuoteAttrReplacements,
        replaceUnsafeDoubleQuoteAttrChar,
      )
    : value;
}

function replaceUnsafeDoubleQuoteAttrChar(match: string) {
  return match === '"' ? "&#34;" : match === "\r" ? "&#13;" : "&amp;";
}

function normalizedValueMatches(a: unknown, b: unknown) {
  const value = normalizeStrAttrValue(b);
  if (Array.isArray(a)) {
    for (const item of a) {
      if (normalizeStrAttrValue(item) === value) {
        return true;
      }
    }
  } else if (normalizeStrAttrValue(a) === value) {
    return true;
  }

  return false;
}

function normalizeStrAttrValue(value: unknown) {
  return isNotNullishOrFalse(value) && value !== true ? value + "" : "";
}
