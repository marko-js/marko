import {
  assertHandlerIsFunction,
  assertPortalElement,
  assertToggledClassNames,
  assertUniqueClassNames,
  assertUniqueStyleProperties,
  assertValidAttrValue,
  assertValidPortalTarget,
} from "../common/errors";
import {
  decodeAccessor,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
  withBranches,
} from "../common/helpers";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  type EncodedAccessor,
  type Scope,
} from "../common/types";
import { trackCleanup } from "./abort-signal";
import {
  _attr,
  _attr_class_names,
  insertChildNodes,
  normalizeAttrValue,
  removeChildNodes,
} from "./dom";
import { _on } from "./event";
import { _content, createAndSetupBranch, type SetupFn } from "./renderer";
import { insertBranchBefore } from "./scope";

const IMPORTANT_REG = /\s*!important\s*$/i;

export function _portal_el(target: unknown, hasBody?: 1): Element {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target, !!hasBody);
  }
  const el = document.querySelector(target as string);
  if (MARKO_DEBUG) {
    assertPortalElement(target as string, el);
  }
  return el!;
}

export function _portal_cleanup(scope: Scope, fn: (scope: Scope) => void) {
  trackCleanup(scope, { delete: fn } as unknown as Set<Scope>);
}

export function _portal_seed(
  scope: Scope,
  index: number,
  el: Element,
  remove: (el: Element) => void,
) {
  const accessor = AccessorPrefix.Portal + index;
  scope[accessor] = el;
  _portal_cleanup(scope, (s) => {
    const cur = s[accessor] as Element | 0 | undefined;
    if (cur) remove(cur);
  });
}

function shouldCheckOverlap(scope: Scope, prev: unknown, elChanged: boolean) {
  // On a resumed scope (`Gen === 1`) with `prev === undefined`, the SSR debug
  // trailing script already validated the initial value; `prev === 0` means it
  // was explicitly cleared on the client and is transitioning inactive -> active.
  return (
    elChanged ||
    prev === 0 ||
    (prev === undefined && scope[AccessorProp.Gen] !== 1)
  );
}

export function _portal_class_item(
  scope: Scope,
  index: number,
  el: Element,
  name: string,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  const active = !!value;
  const prev = scope[accessor] as Element | 0 | undefined;
  if (prev && prev !== el) {
    prev.classList.remove(name);
  }
  if (active) {
    if (
      MARKO_DEBUG &&
      shouldCheckOverlap(scope, prev, !!(prev && prev !== el)) &&
      el.classList.contains(name)
    ) {
      throw new Error(
        `The class \`${name}\` is already present on the \`<portal>\` target.`,
      );
    }
    el.classList.add(name);
    if (prev === undefined) {
      _portal_cleanup(scope, (s) => {
        const cur = s[accessor] as Element | 0 | undefined;
        if (cur) cur.classList.remove(name);
      });
    }
    scope[accessor] = el;
  } else {
    el.classList.remove(name);
    scope[accessor] = 0;
  }
}

export function _portal_class_names(
  scope: Scope,
  index: number,
  el: Element,
  names: string,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertToggledClassNames(names);
  }
  const active = !!value;
  const prev = scope[accessor] as [Element, string] | 0 | undefined;
  if (prev && (prev[0] !== el || prev[1] !== names || !active)) {
    _attr_class_names(prev[0], prev[1], 0);
  }
  if (active) {
    const changed = !prev || prev[0] !== el || prev[1] !== names;
    if (
      MARKO_DEBUG &&
      changed &&
      shouldCheckOverlap(
        scope,
        prev,
        !!(prev && (prev[0] !== el || prev[1] !== names)),
      )
    ) {
      for (const c of names.split(" ")) {
        if (el.classList.contains(c)) {
          throw new Error(
            `The class \`${c}\` is already present on the \`<portal>\` target.`,
          );
        }
      }
    }
    _attr_class_names(el, names, 1);
    if (prev === undefined) {
      _portal_cleanup(scope, (s) => {
        const cur = s[accessor] as [Element, string] | 0 | undefined;
        if (cur) _attr_class_names(cur[0], cur[1], 0);
      });
    }
    scope[accessor] = [el, names];
  } else {
    if (!prev) _attr_class_names(el, names, 0);
    scope[accessor] = 0;
  }
}

export function _portal_class(
  scope: Scope,
  index: number,
  el: Element,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertUniqueClassNames(value);
  }
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  const next = str ? str.split(/\s+/).filter(Boolean) : [];
  const prev = scope[accessor] as [Element, string[]] | undefined;
  if (prev) {
    const [prevEl, prevTokens] = prev;
    if (prevEl !== el) {
      for (const c of prevTokens) prevEl.classList.remove(c);
      for (const c of next) {
        if (MARKO_DEBUG && el.classList.contains(c)) {
          throw new Error(
            `The class \`${c}\` is already present on the \`<portal>\` target.`,
          );
        }
        el.classList.add(c);
      }
    } else {
      for (const c of prevTokens) {
        if (!next.includes(c)) el.classList.remove(c);
      }
      for (const c of next) {
        if (!prevTokens.includes(c)) {
          if (MARKO_DEBUG && el.classList.contains(c)) {
            throw new Error(
              `The class \`${c}\` is already present on the \`<portal>\` target.`,
            );
          }
          el.classList.add(c);
        }
      }
    }
    prev[0] = el;
    prev[1] = next;
  } else {
    for (const c of next) {
      if (
        MARKO_DEBUG &&
        scope[AccessorProp.Gen] !== 1 &&
        el.classList.contains(c)
      ) {
        throw new Error(
          `The class \`${c}\` is already present on the \`<portal>\` target.`,
        );
      }
      el.classList.add(c);
    }
    scope[accessor] = [el, next];
    _portal_cleanup(scope, (s) => {
      const cur = s[accessor] as [Element, string[]] | undefined;
      if (cur) {
        for (const c of cur[1]) cur[0].classList.remove(c);
      }
    });
  }
}

export function _portal_class_resume(
  scope: Scope,
  index: number,
  el: Element,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  const tokens = str ? str.split(/\s+/).filter(Boolean) : [];
  scope[accessor] = [el, tokens];
  _portal_cleanup(scope, (s) => {
    const cur = s[accessor] as [Element, string[]] | undefined;
    if (cur) {
      for (const c of cur[1]) cur[0].classList.remove(c);
    }
  });
}

function setStyleProp(el: HTMLElement, prop: string, rawVal: string) {
  if (IMPORTANT_REG.test(rawVal)) {
    el.style.setProperty(prop, rawVal.replace(IMPORTANT_REG, ""), "important");
  } else {
    el.style.setProperty(prop, rawVal);
  }
}

export function _portal_style_item(
  scope: Scope,
  index: number,
  el: HTMLElement,
  prop: string,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  const active = value || value === 0;
  const prev = scope[accessor] as HTMLElement | 0 | undefined;
  if (prev && prev !== el) {
    prev.style.removeProperty(prop);
  }
  if (active) {
    if (
      MARKO_DEBUG &&
      shouldCheckOverlap(scope, prev, !!(prev && prev !== el)) &&
      el.style.getPropertyValue(prop)
    ) {
      throw new Error(
        `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
      );
    }
    setStyleProp(el, prop, value + "");
    if (prev === undefined) {
      _portal_cleanup(scope, (s) => {
        const cur = s[accessor] as HTMLElement | 0 | undefined;
        if (cur) cur.style.removeProperty(prop);
      });
    }
    scope[accessor] = el;
  } else {
    el.style.removeProperty(prop);
    scope[accessor] = 0;
  }
}

const styleDeclTokenReg =
  /\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"?|'(?:\\[\s\S]|[^'\\])*'?|[():;]/g;
function parseStyleMap(declarations: string): Map<string, string> {
  const map = new Map<string, string>();
  let depth = 0;
  let start = 0;
  let colon = -1;
  for (const { 0: token, index } of declarations.matchAll(styleDeclTokenReg)) {
    if (token === "(") depth++;
    else if (token === ")") depth--;
    else if (!depth) {
      if (token === ";") {
        if (colon >= 0) {
          const prop = declarations.slice(start, colon).trim();
          const val = declarations.slice(colon + 1, index).trim();
          if (prop && val) map.set(prop, val);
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
    if (prop && val) map.set(prop, val);
  }
  return map;
}

export function _portal_style(
  scope: Scope,
  index: number,
  el: HTMLElement,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertUniqueStyleProperties(value);
  }
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  const next = str ? parseStyleMap(str) : new Map<string, string>();
  const prev = scope[accessor] as
    | [HTMLElement, Map<string, string>]
    | undefined;
  if (prev) {
    const [prevEl, prevMap] = prev;
    if (prevEl !== el) {
      for (const prop of prevMap.keys()) prevEl.style.removeProperty(prop);
      for (const [prop, val] of next) {
        if (MARKO_DEBUG && el.style.getPropertyValue(prop)) {
          throw new Error(
            `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
          );
        }
        setStyleProp(el, prop, val);
      }
    } else {
      for (const prop of prevMap.keys()) {
        if (!next.has(prop)) el.style.removeProperty(prop);
      }
      for (const [prop, val] of next) {
        if (
          !prevMap.has(prop) &&
          MARKO_DEBUG &&
          el.style.getPropertyValue(prop)
        ) {
          throw new Error(
            `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
          );
        }
        if (prevMap.get(prop) !== val) setStyleProp(el, prop, val);
      }
    }
    prev[0] = el;
    prev[1] = next;
  } else {
    for (const [prop, val] of next) {
      if (
        MARKO_DEBUG &&
        scope[AccessorProp.Gen] !== 1 &&
        el.style.getPropertyValue(prop)
      ) {
        throw new Error(
          `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
        );
      }
      setStyleProp(el, prop, val);
    }
    scope[accessor] = [el, next];
    _portal_cleanup(scope, (s) => {
      const cur = s[accessor] as [HTMLElement, Map<string, string>] | undefined;
      if (cur) {
        for (const prop of cur[1].keys()) cur[0].style.removeProperty(prop);
      }
    });
  }
}

export function _portal_style_resume(
  scope: Scope,
  index: number,
  el: HTMLElement,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  const map = str ? parseStyleMap(str) : new Map<string, string>();
  scope[accessor] = [el, map];
  _portal_cleanup(scope, (s) => {
    const cur = s[accessor] as [HTMLElement, Map<string, string>] | undefined;
    if (cur) {
      for (const prop of cur[1].keys()) cur[0].style.removeProperty(prop);
    }
  });
}

export function _portal_attr(
  scope: Scope,
  index: number,
  el: Element,
  name: string,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertValidAttrValue(name, value);
  }
  const normalized = normalizeAttrValue(value);
  const prev = scope[accessor] as Element | 0 | undefined;
  if (prev && prev !== el) {
    prev.removeAttribute(name);
  }
  if (normalized != null) {
    if (
      MARKO_DEBUG &&
      shouldCheckOverlap(scope, prev, !!(prev && prev !== el)) &&
      el.hasAttribute(name)
    ) {
      throw new Error(
        `The attribute \`${name}\` is already set on the \`<portal>\` target.`,
      );
    }
    _attr(el, name, value);
    if (prev === undefined) {
      _portal_cleanup(scope, (s) => {
        const cur = s[accessor] as Element | 0 | undefined;
        if (cur) cur.removeAttribute(name);
      });
    }
    scope[accessor] = el;
  } else {
    el.removeAttribute(name);
    scope[accessor] = 0;
  }
}

type PortalEventHandler = (ev: Event, target: Element) => void;
type PortalEventSlot = [
  el: Element,
  type: string,
  handler: PortalEventHandler | false | null | undefined,
];
type PortalEventDispatcher = ((ev: Event, target: Element) => void) & {
  p?: Set<PortalEventSlot>;
  n?: PortalEventHandler | null;
};

function attachPortalEventSlot(
  el: Element,
  type: string,
  slot: PortalEventSlot,
) {
  const key = 1 + type;
  let dispatcher = (el as any)[key] as PortalEventDispatcher | undefined;
  if (!dispatcher?.p) {
    const prev = dispatcher;
    const set = new Set<PortalEventSlot>();
    const fn: PortalEventDispatcher = (ev, target) => {
      fn.n?.(ev, target);
      for (const s of set) {
        if (s[2]) s[2](ev, target);
      }
    };
    fn.p = set;
    fn.n = prev;
    Object.defineProperty(el, key, {
      configurable: true,
      get: () => fn,
      set(val) {
        fn.n = val;
      },
    });
    _on(el, type as any, prev as any);
    dispatcher = fn;
  }
  dispatcher.p!.add(slot);
}

function detachPortalEventSlot(slot: PortalEventSlot) {
  const [el, type] = slot;
  const key = 1 + type;
  const dispatcher = (el as any)[key] as PortalEventDispatcher | undefined;
  if (dispatcher?.p) {
    dispatcher.p.delete(slot);
    if (!dispatcher.p.size) {
      const native = dispatcher.n;
      delete (el as any)[key];
      (el as any)[key] = native || null;
    }
  }
}

export function _portal_on(
  scope: Scope,
  index: number,
  el: Element,
  type: string,
  handler: PortalEventHandler | false | null | undefined,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("on" + type, handler);
  }
  const slot = scope[accessor] as PortalEventSlot | undefined;
  if (slot) {
    if (slot[0] !== el) {
      detachPortalEventSlot(slot);
      slot[0] = el;
      attachPortalEventSlot(el, type, slot);
    }
    slot[2] = handler;
  } else {
    const newSlot: PortalEventSlot = [el, type, handler];
    attachPortalEventSlot(el, type, newSlot);
    scope[accessor] = newSlot;
    _portal_cleanup(scope, (s) => {
      const cur = s[accessor] as PortalEventSlot | undefined;
      if (cur) detachPortalEventSlot(cur);
    });
  }
}

export const portalBranchCleanup = {
  delete(branch: BranchScope) {
    removeChildNodes(
      branch[AccessorProp.StartNode],
      branch[AccessorProp.EndNode],
    );
  },
};

export const _portal = /*@__PURE__*/ withBranches(function _portal(
  nodeAccessor: EncodedAccessor,
  template?: string | 0,
  walks?: string | 0,
  setup?: SetupFn | 0,
) {
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const branchAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
  const renderer = _content("", template, walks, setup)();
  return (scope: Scope, target: unknown) => {
    const el =
      typeof target === "string" ? _portal_el(target, 1) : (target as Element);
    let branch = scope[branchAccessor] as BranchScope | undefined;
    if (branch) {
      if (branch[AccessorProp.StartNode].parentNode !== el) {
        insertChildNodes(
          el,
          null,
          branch[AccessorProp.StartNode],
          branch[AccessorProp.EndNode],
        );
      }
    } else {
      branch = scope[branchAccessor] = createAndSetupBranch(
        scope[AccessorProp.Global],
        renderer,
        scope,
        el,
      );
      insertBranchBefore(branch, el, null);
      trackCleanup(branch, portalBranchCleanup as unknown as Set<Scope>);
    }
  };
});
