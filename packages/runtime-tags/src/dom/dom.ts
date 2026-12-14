import {
  assertExclusiveAttrs,
  assertToggledClassNames,
  assertValidAttrName,
  assertValidAttrValue,
  assertValidContent,
  assertValidTextValue,
} from "../common/errors";
import {
  classAPIRenderer,
  escapeStyleValue,
  getEventType,
  isEventHandler,
  isNotNullishOrFalse,
  withDynamicHtml,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ControlledType,
  RendererProp,
  type Scope,
} from "../common/types";
import { onAbort } from "./abort-signal";
import { rendererKey, setBranch } from "./control-flow";
import {
  type ControllableSpreadHelper,
  controllableScripts,
} from "./controllable";
import { _on } from "./event";
import { parseHTML } from "./parse-html";
import { createAndSetupBranch, type Renderer } from "./renderer";
import {
  mergeClass,
  type SharedElement,
  sharedTargets,
  withWholeAttrs,
} from "./shared";
import { _id, subscribeToScopeSet } from "./signals";

export function _to_text(value: unknown) {
  if (MARKO_DEBUG) {
    assertValidTextValue(value);
  }
  // Numeric 0 is special-cased so it still renders; bigint `0n` deliberately is
  // not (not worth the DOM-runtime size).
  return value || value === 0 ? value + "" : "";
}

// Every name is set without a namespace, so `xlink:href` and `xml:lang` are
// unsupported on the client; SVG 2's `href` and plain `lang` replace them.
export function _attr(element: Element, name: string, value: unknown) {
  if (MARKO_DEBUG) {
    assertValidAttrValue(name, value);
  }
  setAttribute(element, name, normalizeAttrValue(value));
}

function setAttribute(
  element: Element,
  name: string,
  value: string | undefined,
) {
  // TODO: benchmark if it is actually faster to check first
  if (element.getAttribute(name) != value) {
    if (value == null) {
      element.removeAttribute(name);
    } else {
      element.setAttribute(name, value);
    }
  }
}

export const _attr_class = /*@__PURE__*/ withWholeAttrs(function _attr_class(
  element: Element,
  value: unknown,
) {
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  const el = element as SharedElement;
  setAttribute(
    element,
    "class",
    (sharedTargets && el["0c"] ? mergeClass(el, str) : str) || undefined,
  );
});

export function _attr_class_items(
  element: Element,
  items: Record<string, unknown>,
) {
  for (const key in items) {
    _attr_class_item(element, key, items[key]);
  }
}

export function _attr_class_item(
  element: Element,
  name: string,
  value: unknown,
) {
  element.classList.toggle(name, !!value);
}

// A style import's class or a key can hold several names, one space apart.
export function _attr_class_names(
  element: Element,
  names: string,
  value: unknown,
) {
  if (MARKO_DEBUG) {
    assertToggledClassNames(names);
  }
  if (!names.includes(" ")) {
    element.classList.toggle(names, !!value);
  } else if (value) {
    element.classList.add(...names.split(" "));
  } else {
    element.classList.remove(...names.split(" "));
  }
}

export const _attr_style = /*@__PURE__*/ withWholeAttrs(function _attr_style(
  element: Element,
  value: unknown,
) {
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  const el = element as SharedElement;
  if (sharedTargets && el["0s"]) {
    const prev = el["0s"];
    const extra: string[] = [];
    let style = str;
    for (let i = 0; i < el.style.length; i++) {
      const name = el.style[i];
      if (!prev.includes(name)) {
        extra.push(name);
        style +=
          (style && ";") +
          name +
          ":" +
          el.style.getPropertyValue(name) +
          (el.style.getPropertyPriority(name) ? "!important" : "");
      }
    }
    setAttribute(el, "style", style || undefined);
    el["0s"] = Array.from(el.style).filter((name) => !extra.includes(name));
  } else setAttribute(element, "style", str || undefined);
});

export function _attr_style_items(
  element: HTMLElement,
  items: Record<string, unknown>,
) {
  for (const key in items) {
    _attr_style_item(element, key, items[key]);
  }
}

export function _attr_style_item(
  element: HTMLElement,
  name: string,
  value: unknown,
) {
  element.style.setProperty(name, _to_text(value));
}

// A style value read from a module, as text in the template's double-quoted attribute.
export function _attr_style_text(value: unknown) {
  return toDelimitedString(value, ";", stringifyStyleEntry).replace(
    /[&"]/g,
    escapeStyleTextChar,
  );
}

function escapeStyleTextChar(char: string) {
  return char === "&" ? "&amp;" : "&#34;";
}

export function _style_shell(scope: Scope, nodeAccessor: Accessor) {
  const element = scope[nodeAccessor] as Element;
  const id = _id(scope);
  _attr_nonce(scope, nodeAccessor);
  _attr(element, "class", id);
  _text_content(element, "." + id + "~*{}");
}

export function _style_rule_item(
  element: HTMLStyleElement,
  name: string,
  value: unknown,
) {
  const text = element.textContent!;
  const decl = name + ":" + escapeStyleValue(_to_text(value)) + ";";
  let start = text.indexOf("{" + name + ":");
  if (!~start) start = text.indexOf(";" + name + ":");
  _text_content(
    element,
    ~start
      ? // `escapeStyleValue` never emits a raw `;`, so the next one ends the declaration.
        text.slice(0, ++start) + decl + text.slice(text.indexOf(";", start) + 1)
      : text.slice(0, -1) + decl + "}",
  );
}

export function _attr_nonce(scope: Scope, nodeAccessor: Accessor) {
  _attr(scope[nodeAccessor], "nonce", scope[AccessorProp.Global].cspNonce);
}

export function _text(node: Text | Comment, value: unknown) {
  const normalizedValue = _to_text(value);
  // TODO: benchmark if it is actually faster to check data first
  if (node.data !== normalizedValue) {
    node.data = normalizedValue;
  }
}

export function _text_content(node: ParentNode, value: unknown) {
  const normalizedValue = _to_text(value);
  if (node.textContent !== normalizedValue) {
    // Text-only, so a child is its one text node: updating it in place is
    // faster than replacing it.
    (node.firstChild || node).textContent = normalizedValue;
  }
}

export function _attrs(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  controllable?: ControllableSpreadHelper,
) {
  const el = scope[nodeAccessor] as Element;
  const prev = sharedTargets && (el as SharedElement)["0a"];
  for (let i = prev ? prev.length : el.attributes.length; i--;) {
    const name = prev ? prev[i] : el.attributes.item(i)!.name;
    if (
      !(nextAttrs && (name in nextAttrs || hasAttrAlias(el, name, nextAttrs)))
    ) {
      if (sharedTargets && name === "class") _attr_class(el, undefined);
      else if (sharedTargets && name === "style") _attr_style(el, undefined);
      else el.removeAttribute(name);
    }
  }

  if (MARKO_DEBUG) {
    assertExclusiveAttrs(nextAttrs);
  }

  attrsInternal(scope, nodeAccessor, nextAttrs, controllable);
}

export function _attrs_content(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  controllable?: ControllableSpreadHelper,
) {
  _attrs(scope, nodeAccessor, nextAttrs, controllable);
  _attr_content(
    scope,
    nodeAccessor,
    nextAttrs?.content as Renderer | undefined,
  );
}

function hasAttrAlias(
  element: Element,
  attr: string,
  nextAttrs: Record<string, unknown>,
) {
  return (
    attr === "checked" &&
    element.tagName === "INPUT" &&
    "checkedValue" in nextAttrs
  );
}

export function _attrs_partial(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  skip: Record<string, 1>,
  controllable?: ControllableSpreadHelper,
) {
  const el = scope[nodeAccessor] as Element;
  const partial: Partial<typeof nextAttrs> = {};

  const prev = sharedTargets && (el as SharedElement)["0a"];
  for (let i = prev ? prev.length : el.attributes.length; i--;) {
    const name = prev ? prev[i] : el.attributes.item(i)!.name;
    if (
      !skip[name] &&
      !(nextAttrs && (name in nextAttrs || hasAttrAlias(el, name, nextAttrs)))
    ) {
      if (sharedTargets && name === "class") _attr_class(el, undefined);
      else if (sharedTargets && name === "style") _attr_style(el, undefined);
      else el.removeAttribute(name);
    }
  }

  for (const name in nextAttrs) {
    const key = isEventHandler(name) ? `on-${getEventType(name)}` : name;
    if (!skip[key]) partial[key] = nextAttrs[name];
  }

  if (MARKO_DEBUG) {
    assertExclusiveAttrs({ ...nextAttrs, ...skip });
  }

  attrsInternal(scope, nodeAccessor, partial, controllable);
}

export function _attrs_partial_content(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  skip: Record<string, 1>,
  controllable?: ControllableSpreadHelper,
) {
  _attrs_partial(scope, nodeAccessor, nextAttrs, skip, controllable);
  _attr_content(
    scope,
    nodeAccessor,
    nextAttrs?.content as Renderer | undefined,
  );
}

function attrsInternal(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  controllable?: ControllableSpreadHelper,
) {
  const el = scope[nodeAccessor] as Element;
  if (sharedTargets && (el as SharedElement)["0a"]) {
    (el as SharedElement)["0a"] = nextAttrs ? Object.keys(nextAttrs) : [];
  }
  let events = scope[AccessorPrefix.EventAttributes + nodeAccessor] as
    | undefined
    | Record<string, unknown>;
  let skip: RegExp | void = undefined;
  for (const name in events) events[name] = 0;
  // Only a spread that claims the element's controllable may release it; one
  // owned by a static attr is installed by a signal that does not re-run here.
  if (controllable) {
    scope[AccessorPrefix.ControlledType + nodeAccessor] = ControlledType.None;
    scope[AccessorPrefix.ControlledHandler + nodeAccessor] = 0;
    // A lone `null`/`undefined`/`false` spread reaches here unwrapped, and has
    // no controlled attrs to claim; the attr loop below is a no-op on it.
    if (nextAttrs) skip = controllable(scope, nodeAccessor, nextAttrs);
  }

  // https://jsperf.com/object-keys-vs-for-in-with-closure/194
  for (const name in nextAttrs) {
    const value = nextAttrs[name];
    switch (name) {
      case "class":
        _attr_class(el, value);
        break;
      case "style":
        _attr_style(el, value);
        break;
      default: {
        if (MARKO_DEBUG) {
          assertValidAttrName(name);
        }

        if (isEventHandler(name)) {
          (events ||= scope[AccessorPrefix.EventAttributes + nodeAccessor] =
            {})[getEventType(name)] = value;
        } else if (
          !(skip?.test(name) || (name === "content" && el.tagName !== "META"))
        ) {
          _attr(el, name, value);
        }
        break;
      }
    }
  }
}

// Deliberately no `withBranches`: this branch is a leaf, so every nested branch
// latches on its own and destroy already kills what a stale render could reach.
export function _attr_content(
  scope: Scope,
  nodeAccessor: Accessor,
  content: Renderer | undefined,
) {
  if (MARKO_DEBUG) {
    // eslint-disable-next-line no-var
    var value = content;
  }
  // A `<define>` variable or attribute tag holds the content it renders.
  content = (content as { content?: Renderer } | undefined)?.content || content;
  if (classAPIRenderer && content) {
    content = classAPIRenderer<Renderer>(content);
  }
  if (MARKO_DEBUG) {
    assertValidContent(value, content);
  }
  if (
    scope[AccessorPrefix.ConditionalRenderer + nodeAccessor] !==
    (scope[AccessorPrefix.ConditionalRenderer + nodeAccessor] =
      rendererKey(content))
  ) {
    setBranch(scope, nodeAccessor, content, createAndSetupBranch);
    if (content?.[RendererProp.Accessor]) {
      subscribeToScopeSet(
        content[RendererProp.Owner]!,
        content[RendererProp.Accessor],
        scope[AccessorPrefix.BranchScopes + nodeAccessor],
      );
    }
  }

  content?.[RendererProp.LocalClosures]?.(
    scope[AccessorPrefix.BranchScopes + nodeAccessor],
  );
}

export function _attrs_script(scope: Scope, nodeAccessor: Accessor) {
  const el = scope[nodeAccessor] as Element;
  const events = scope[AccessorPrefix.EventAttributes + nodeAccessor] as Record<
    string,
    any
  >;

  // A table, not a switch: naming each handler here, or a case per kind, puts
  // all five in this shared function, so every page with a spread pays.
  controllableScripts[
    scope[AccessorPrefix.ControlledType + nodeAccessor] as ControlledType
  ]?.(scope, nodeAccessor);

  for (const name in events) {
    _on(el, name as any, events[name]);
  }
}

export const _html = /*@__PURE__*/ withDynamicHtml(function _html(
  scope: Scope,
  value: unknown,
  accessor: Accessor,
) {
  const prevValue = scope[AccessorPrefix.DynamicHTMLValue + accessor];
  // Equal markup stays, since re-parsing it loses focus and element identity.
  if (
    prevValue !==
    (scope[AccessorPrefix.DynamicHTMLValue + accessor] = _to_text(value))
  ) {
    const firstChild = scope[accessor] as ChildNode;
    const parentNode = firstChild.parentNode!;
    const lastChild = (scope[AccessorPrefix.DynamicHTMLLastChild + accessor] ||
      firstChild) as ChildNode;
    const newContent = parseHTML(
      scope[AccessorPrefix.DynamicHTMLValue + accessor],
      (parentNode as Element).namespaceURI!,
    );

    // Resumed markup sits between its markers with no value kept: equal nodes stay.
    if (prevValue == null && lastChild !== firstChild) {
      let node = firstChild;
      let newNode = newContent.firstChild;
      while (
        (node = node.nextSibling!) !== lastChild &&
        node.isEqualNode(newNode)
      ) {
        newNode = newNode!.nextSibling;
      }
      if (node === lastChild && !newNode) return;
    }

    const newFirstChild = (scope[accessor] =
      newContent.firstChild || newContent.appendChild(new Text()));
    const newLastChild = (scope[
      AccessorPrefix.DynamicHTMLLastChild + accessor
    ] = newContent.lastChild!);
    // A hole at a branch's edge moves the edge with it.
    const branch = scope[AccessorProp.ClosestBranch];
    if (branch?.[AccessorProp.StartNode] === firstChild) {
      branch[AccessorProp.StartNode] = newFirstChild;
    }
    if (branch?.[AccessorProp.EndNode] === lastChild) {
      branch[AccessorProp.EndNode] = newLastChild;
    }
    // A foreign namespace parses into an element, not a fragment, so its
    // children go in one call.
    firstChild.before(...newContent.childNodes);
    removeChildNodes(firstChild, lastChild);
  }
});

export function normalizeAttrValue(value: unknown) {
  if (isNotNullishOrFalse(value)) {
    return value === true ? "" : value + "";
  }
}

export function _lifecycle(
  scope: Scope,
  thisObj: Record<string, unknown> & {
    onMount?: (this: unknown) => Record<string, unknown> | void;
    onUpdate?: (this: unknown) => void;
    onDestroy?: (this: unknown) => void;
  },
  index: number = 0,
) {
  const accessor = AccessorPrefix.Lifecycle + index;
  const instance = scope[accessor] as typeof thisObj;
  if (instance) {
    Object.assign(instance, thisObj);
    instance.onUpdate?.();
  } else {
    scope[accessor] = thisObj;
    if (MARKO_DEBUG) {
      const snapshot = { ...thisObj };
      Object.assign(thisObj, thisObj.onMount?.());
      for (const prop in snapshot) {
        if (!Object.is(snapshot[prop], thisObj[prop])) {
          throw new Error(
            `Tried to overwrite existing property "${prop}" in <lifecycle> onMount.`,
          );
        }
      }
    } else {
      Object.assign(thisObj, thisObj.onMount?.());
    }
    onAbort(scope, accessor, (_?: never) => thisObj.onDestroy?.());
  }
}

export function removeChildNodes(
  startNode: ChildNode,
  endNode: ChildNode | null,
) {
  endNode = endNode!.nextSibling;
  while (startNode !== endNode) {
    const next = startNode.nextSibling;
    startNode.remove();
    startNode = next!;
  }
}

export function insertChildNodes(
  parentNode: ParentNode,
  referenceNode: Node | null,
  startNode: Node,
  endNode: Node | null,
) {
  endNode = endNode!.nextSibling;
  while (startNode !== endNode) {
    const next = startNode.nextSibling;
    parentNode.insertBefore(startNode, referenceNode);
    startNode = next!;
  }
}
