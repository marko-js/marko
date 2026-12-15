import { RendererProp } from "./accessor.debug";
import { isAttrTag } from "./attr-tag";
import {
  classNamesReg,
  findRepeatedName,
  getStyleProperties,
  getWrongAttrSuggestion,
  invalidNativeAttrNameReg,
  stringifyClassEntry,
  toDelimitedString,
} from "./helpers";

export const lowercaseOnAttrReg = /^on[a-z]/;

// Both ids are property names in the inline resume script. A registry
// lookup must never resolve to a property inherited from Object.prototype.
export function getIdError(name: "runtimeId" | "renderId", id: unknown) {
  if (typeof id !== "string" || !/^[_a-z][_a-z0-9]*$/i.test(id)) {
    return `Invalid ${name}: "${id}". The ${name} must start with a letter or underscore and only contain letters, numbers, and underscores.`;
  }
  if (id in Object.prototype) {
    return `Invalid ${name}: "${id}". Choose a name that is not a property of Object.prototype.`;
  }
}

export function assertValidId(name: "runtimeId" | "renderId", id: unknown) {
  const error = getIdError(name, id);
  if (error) throw new Error(error);
}

// A tag variable set again while its scope first renders, which only a write while
// rendering does (its initial value or controller sets it once).
export function assignedWhileRenderingError(name: string) {
  return new Error(
    `\`${name}\` is a [tag variable](https://markojs.com/docs/reference/language#tag-variables) and can only be assigned within a script or event handler, not while rendering.`,
  );
}

export function actionCalledWhileRenderingError() {
  return new Error(
    "An [`<action>` tag](https://markojs.com/docs/reference/core-tag#action)'s function can only be called within a script or event handler, not while rendering.",
  );
}

// An `<action>`'s `value=` its template can't show to be a function, checked as it is called.
export function assertActionFn(fn: unknown) {
  if (typeof fn !== "function") {
    throw new Error(
      "The [`<action>` tag](https://markojs.com/docs/reference/core-tag#action) `value=` must be a function.",
    );
  }
  return fn;
}

export function assertValidAttrValue(name: string, value: unknown) {
  if (value && typeof value !== "string" && lowercaseOnAttrReg.test(name)) {
    throw new Error(
      `The \`${name}\` attribute must be a string or a falsey value (\`null\`, \`undefined\`, \`false\`, \`0\`, …), but received type "${typeof value}". To attach an event listener, use the \`on${name[2].toUpperCase()}${name.slice(3)}\` event handler instead.`,
    );
  }

  if (typeof value === "function") {
    // Consumed handlers (events, change handlers, content) never reach the
    // attribute writers, so a function here would render as its source code.
    throw new Error(
      `The \`${name}\` attribute cannot be a function.${
        /Change$/.test(name)
          ? " A change handler is only used when its matching controllable attribute combination applies."
          : ""
      }`,
    );
  }

  const unrenderable = describeUnrenderable(value);
  if (unrenderable) {
    throw new Error(`The \`${name}\` attribute cannot be ${unrenderable}.`);
  }
}

// A class name may appear only once in a `class` value, since the client toggles one by
// itself; a module's class table meets every combination of its toggles as it loads.
export function assertUniqueClassNames(value: unknown) {
  const name = findRepeatedName(
    splitClassNames(toDelimitedString(value, " ", stringifyClassEntry)).map(
      toGroup,
    ),
  );
  if (name !== undefined) {
    throw new Error(
      `The class \`${name}\` appears more than once in the \`class\` value; a class name may appear only once.`,
    );
  }
}

// A style import read the client toggles holds names one space apart.
export function assertToggledClassNames(names: string) {
  if (!classNamesReg.test(names)) {
    throw new Error(
      `The toggled class ${JSON.stringify(names)} read from a style import must separate its class names with single spaces.`,
    );
  }
}

// A style property may appear in only one part of a `style` value, an array item or an
// object entry, since the client sets an item by itself; one string may repeat its own.
export function assertUniqueStyleProperties(value: unknown) {
  const name = findRepeatedName(addStylePartProperties(value, []));
  if (name !== undefined) {
    throw new Error(
      `The style property \`${name}\` is also written by another part of the \`style\` value; a style property may appear only once in a \`style\` value.`,
    );
  }
}

function splitClassNames(classes: string) {
  return classes.split(/\s+/).filter(Boolean);
}

function addStylePartProperties(value: unknown, groups: string[][]) {
  if (value) {
    if (typeof value !== "object") {
      groups.push(getStyleProperties(value + ""));
    } else if (Array.isArray(value)) {
      for (const part of value) addStylePartProperties(part, groups);
    } else {
      for (const name in value) groups.push([name]);
    }
  }
  return groups;
}

function toGroup(name: string) {
  return [name];
}

export function assertValidTextValue(value: unknown) {
  const unrenderable = describeUnrenderable(value);
  if (unrenderable) {
    throw new Error(`Text content cannot be ${unrenderable}.`);
  }
  if (isSilentlyDropped(value)) {
    console.warn(
      `Text content of \`${describeDropped(value)}\` renders as nothing; convert it to a string or number to render it.`,
    );
  }
}

// `NaN` and bigint `0n` are dropped by the falsiness checks in the writers
// (only numeric 0 is special-cased there), so surface the drop in debug.
function isSilentlyDropped(value: unknown) {
  return value !== value || (typeof value === "bigint" && !value);
}

function describeDropped(value: unknown) {
  return value !== value ? "NaN" : "0n";
}

function describeUnrenderable(value: unknown) {
  if (typeof value === "symbol") {
    return "a symbol";
  }

  if (typeof value === "object" && value !== null) {
    let stringified;
    try {
      stringified = `${value}`;
    } catch {
      stringified = "[object Object]";
    }
    if (/^\[object \w+\]$/.test(stringified)) {
      return stringified === "[object Promise]"
        ? "a promise (use the `<await>` tag to render its resolved value)"
        : stringified === "[object Object]"
          ? "a plain object (it would render as `[object Object]`)"
          : `a value that renders as \`${stringified}\``;
    }
  }
}

export function assertValidLoopKey(key: unknown, seenKeys?: Set<unknown>) {
  if ((typeof key !== "string" && typeof key !== "number") || key !== key) {
    throw new Error(
      `A \`<for>\` tag's \`by\` attribute must return a string or number for each item, but received ${key === null || key !== key ? key : `type "${typeof key}"`}.`,
    );
  }

  if (seenKeys) {
    if (seenKeys.has(key)) {
      throw new Error(
        `A \`<for>\` tag's \`by\` attribute must return a unique value for each item, but \`${key}\` was used more than once.`,
      );
    }
    seenKeys.add(key);
  }
}

export function assertValidList(value: unknown) {
  if (
    value &&
    typeof (value as Iterable<unknown>)[Symbol.iterator] !== "function"
  ) {
    throw new Error(
      `A \`<for>\` tag's \`of\` attribute must be an iterable, such as an array, but received ${describeForValue(value)}.`,
    );
  }
}

export function assertOptionalRangeNumber(name: string, value: unknown) {
  // Unlike `to`, a truthy `from`/`step` reaches `start + i * delta` uncoerced,
  // where a non-number `from` concatenates, so debug requires a real number.
  if (value && (typeof value !== "number" || !isFinite(value))) {
    throw new Error(
      `A \`<for>\` tag's \`${name}\` attribute must be a finite number, but received ${describeForValue(value)}.`,
    );
  }
}

export function assertValidRangeBound(name: string, value: unknown) {
  // `isFinite` coerces like the range arithmetic, so a debug throw matches production.
  if (!isFinite(value as number)) {
    throw new Error(
      `A \`<for>\` tag's \`${name}\` attribute must be a finite number, but received ${describeForValue(value)}.`,
    );
  }
}

function describeForValue(value: unknown) {
  return typeof value === "number" || typeof value === "bigint"
    ? `\`${value}\``
    : value === null
      ? "null"
      : `type "${typeof value}"`;
}

export function assertValidAttrName(name: string) {
  if (invalidNativeAttrNameReg.test(name)) {
    throw new Error(`Invalid attribute name: ${JSON.stringify(name)}`);
  }
  const suggestion = getWrongAttrSuggestion(name);
  if (suggestion) {
    throw new Error(
      `\`${name}\` is not a valid attribute, did you mean \`${suggestion}\`?`,
    );
  }
}

export function _el_read_error() {
  if (MARKO_DEBUG) {
    throw new Error(
      "Element references can only be read in scripts and event handlers.",
    );
  }
}

export function _hoist_read_error() {
  if (MARKO_DEBUG) {
    throw new Error(
      "Hoisted values can only be read in scripts and event handlers.",
    );
  }
}

export function _signal_read_error() {
  if (MARKO_DEBUG) {
    throw new Error("Cannot use $signal in a server render.");
  }
}

export function _debug_assert_hoist(value: unknown) {
  if (value !== undefined && typeof value !== "function") {
    throw new Error(
      `Hoisted values must be functions, received type "${typeof value}".`,
    );
  }
}

export function assertExclusiveAttrs(
  attrs: Record<string, unknown> | undefined,
  onError = throwErr,
  // The translator passes attribute positions, where 0 is set.
  isSet: (value: unknown) => unknown = isTruthy,
) {
  if (attrs) {
    let exclusiveAttrs: undefined | string[];
    if (isSet(attrs.checkedChange)) {
      (exclusiveAttrs ||= []).push("checkedChange");
    }

    if ("checkedValue" in attrs) {
      (exclusiveAttrs ||= []).push("checkedValue");

      if ("checked" in attrs) {
        exclusiveAttrs.push("checked");
      }
    } else if (isSet(attrs.checkedValueChange)) {
      (exclusiveAttrs ||= []).push("checkedValueChange");
      if ("checked" in attrs) {
        exclusiveAttrs.push("checked");
      }
    }

    if (isSet(attrs.valueChange)) {
      (exclusiveAttrs ||= []).push("valueChange");

      // Only `checked` makes an `<input>` checkable, and a checkable's value is
      // never user-editable, so pairing the two binds a value nothing can change.
      if ("checked" in attrs && !exclusiveAttrs.includes("checked")) {
        exclusiveAttrs.push("checked");
      }
    }

    if (exclusiveAttrs && exclusiveAttrs.length > 1) {
      onError(
        `The attributes ${joinWithAnd(exclusiveAttrs)} are mutually exclusive.`,
      );
    }
  }
}

export function assertNoValueBindingOnCheckable(
  type: unknown,
  valueChange: unknown,
) {
  if (
    valueChange &&
    /^(?:button|checkbox|hidden|image|radio|reset|submit)$/i.test(
      type as string,
    )
  ) {
    console.error(
      `\`valueChange\` cannot be used on a \`type="${type}"\` \`<input>\` — user interaction can never change its \`value\`.` +
        (/^[cr]/i.test(type as string)
          ? " Bind `checked` or `checkedValue` instead."
          : ""),
    );
  }
}

export function assertHandlerIsFunction(name: string, value: unknown) {
  if (value && typeof value !== "function") {
    throw new Error(
      `The \`${name}\` handler must be a function or a falsey value (\`null\`, \`undefined\`, \`false\`, \`0\`, …), but received type "${typeof value}".`,
    );
  }
}

// The compiler rejects attribute tags on a tag it knows is native and `<@content>`
// on any tag; `content` is checked where it renders, by `assertValidContent`.
export function assertNoNativeAttrTags(
  tagName: string,
  input: Record<string, unknown> | undefined,
) {
  for (const name in input) {
    if (name !== "content" && isAttrTag(input[name])) {
      throw new Error(
        `A dynamic tag passed the native \`<${tagName}>\` tag an [attribute tag](https://markojs.com/docs/reference/language#attribute-tags) as \`${name}\`, but [native tags](https://markojs.com/docs/reference/native-tag) do not support attribute tags.`,
      );
    }
  }
}

// A native tag's content is falsy, body content, or a `<define>` variable or attribute tag
// holding it; the compat layer makes Class content and templates into renderers first.
export function assertValidContent(value: any, renderer: any) {
  if (value && !renderer?.[RendererProp.Id]) {
    throw new Error(
      `The \`content\` attribute on a [native tag](https://markojs.com/docs/reference/native-tag#content) must be body content, a \`<define>\` tag variable or attribute tag holding it, or a falsey value (\`null\`, \`undefined\`, \`false\`, \`0\`, …), but received type "${typeof value}".`,
    );
  }
}

export function assertValidTagName(tagName: string) {
  if (!/^[a-z][a-z0-9._-]*$/i.test(tagName)) {
    throw new Error(
      `Invalid tag name: "${tagName}". Tag names must start with a letter and contain only letters, numbers, periods, hyphens, and underscores.`,
    );
  }
}

// The parser ignores a tag name's case and `createElementNS` keeps it, so names that
// differ only in case never match each other's element.
export function assertTagNameAsParsed(
  previous: Partial<Element> | undefined,
  tagName: string,
) {
  if (previous?.localName?.toLowerCase() === tagName.toLowerCase()) {
    throw new Error(
      `A dynamic tag rendered the native \`<${tagName}>\` tag where \`<${previous.localName}>\` was. The browser's parser ignores the difference in case but the client does not, so the element is created again when it updates. Write the name as the browser parses it: lowercase in HTML, and SVG's mixed case, as in \`foreignObject\`.`,
    );
  }
}

function isTruthy(value: unknown) {
  return value;
}

function throwErr(msg: string) {
  throw new Error(msg);
}

function joinWithAnd(a: string[]) {
  switch (a.length) {
    case 0:
      return "";
    case 1:
      return a[0];
    case 2:
      return `${a[0]} and ${a[1]}`;
    default:
      return `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`;
  }
}
