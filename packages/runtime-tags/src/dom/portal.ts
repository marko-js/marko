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
  IMPORTANT_REG,
  parseStyleDecls,
  SIMPLE_ID_REG,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
  withBranches,
} from "../common/helpers";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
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
import { prepareEffects, queueEffect, rendering, runEffects } from "./queue";
import { _content, createAndSetupBranch, type SetupFn } from "./renderer";
import { insertBranchBefore } from "./scope";

export function _portal_query(target: unknown): Element | null {
  if (MARKO_DEBUG) {
    assertValidPortalTarget(target);
  }
  switch (target as string) {
    case "html":
      return document.documentElement;
    case "body":
      return document.body;
    case "head":
      return document.head;
    default:
      return SIMPLE_ID_REG.test(target as string)
        ? document.getElementById((target as string).slice(1))
        : document.querySelector(target as string);
  }
}

export function _portal_resolve(
  val: Element | string | undefined,
): Element | null | undefined {
  return typeof val === "string" ? _portal_query(val) : val;
}

export function _portal_with(
  scope: Scope,
  target: unknown,
  fn: (el: Element) => void,
  cacheSlot?: number,
) {
  const cached =
    cacheSlot !== undefined
      ? (scope[AccessorPrefix.Portal + cacheSlot] as Element | undefined)
      : undefined;
  const el = cached || _portal_query(target);
  if (el) {
    if (cacheSlot !== undefined && !cached) {
      scope[AccessorPrefix.Portal + cacheSlot] = el;
    }
    fn(el);
  } else if (rendering) {
    queueEffect(scope, (s) => {
      if (s[AccessorProp.ClosestBranch]?.[AccessorProp.Gen] !== 0) {
        const resolved =
          (cacheSlot !== undefined
            ? (s[AccessorPrefix.Portal + cacheSlot] as Element | undefined)
            : undefined) || _portal_query(target);
        if (MARKO_DEBUG) {
          assertPortalElement(target as string, resolved);
        }
        if (cacheSlot !== undefined) {
          s[AccessorPrefix.Portal + cacheSlot] = resolved;
        }
        runEffects(prepareEffects((_?: never) => fn(resolved!)));
      }
    });
  } else if (MARKO_DEBUG) {
    assertPortalElement(target as string, el);
  }
}

export function _portal_cleanup(scope: Scope, fn: (scope: Scope) => void) {
  const g = scope[AccessorProp.Global];
  const render = (self as any)[g.runtimeId as string]?.[g.renderId as string];
  let phId: string | undefined;
  if (render?.p) {
    for (
      let b: BranchScope | undefined = (scope as BranchScope)[
        AccessorProp.BranchAccessor
      ]
        ? (scope as BranchScope)
        : scope[AccessorProp.ClosestBranch];
      b;
      b = b[AccessorProp.ParentBranch]
    ) {
      const ba = b[AccessorProp.BranchAccessor];
      if (ba?.startsWith(AccessorProp.PlaceholderBranch)) {
        phId = ba.slice(AccessorProp.PlaceholderBranch.length);
        break;
      }
    }
  }
  if (phId) {
    const dismissed = (render.d ||= {});
    const entry = dismissed[phId];
    if (entry === 1) return;
    const set = (entry || (dismissed[phId] = new Set())) as Set<() => void>;
    const run = (_?: Scope) => {
      if (set.delete(run)) fn(scope);
    };
    set.add(run);
    trackCleanup(scope, { delete: run });
  } else {
    trackCleanup(scope, { delete: fn });
  }
}

function checkClassOverlap(el: Element, names: string) {
  for (const c of names.split(" ")) {
    if (c && el.classList.contains(c)) {
      throw new Error(
        `The class \`${c}\` is already present on the \`<portal>\` target.`,
      );
    }
  }
}

export function _debug_portal_class_add(el: Element, names: string) {
  checkClassOverlap(el, names);
  _attr_class_names(el, names, 1);
}

export function _portal_class_item(
  scope: Scope,
  maskIndex: number,
  bit: number,
  el: Element,
  names: string,
  value: unknown,
) {
  if (MARKO_DEBUG && names.includes(" ")) {
    assertToggledClassNames(names);
  }
  const accessor = AccessorPrefix.Portal + maskIndex;
  const mask = (scope[accessor] as number) || 0;
  if (value) {
    if (!(mask & bit)) {
      if (MARKO_DEBUG) {
        checkClassOverlap(el, names);
      }
      _attr_class_names(el, names, 1);
      scope[accessor] = mask | bit;
    }
  } else if (mask & bit) {
    _attr_class_names(el, names, 0);
    scope[accessor] = mask & ~bit;
  }
}

export function _portal_class(
  scope: Scope,
  index: number,
  el: Element,
  value: unknown,
  prevTarget?: Element | null,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertUniqueClassNames(value);
  }
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  const next = str ? str.split(/\s+/).filter(Boolean) : [];
  const rawPrev = scope[accessor] as string | [Element, string[]] | undefined;
  if (rawPrev !== undefined) {
    const prevEl = typeof rawPrev === "string" ? prevTarget || el : rawPrev[0];
    const prevTokens =
      typeof rawPrev === "string"
        ? rawPrev
          ? rawPrev.split(" ")
          : []
        : rawPrev[1];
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
  }
  scope[accessor] = [el, next];
}

export function _portal_class_cleanup(
  scope: Scope,
  index: number,
  el?: Element | null,
) {
  const cur = scope[AccessorPrefix.Portal + index] as
    | string
    | [Element, string[]]
    | undefined;
  if (typeof cur === "string") {
    if (cur && el) _attr_class_names(el, cur, 0);
  } else if (cur) {
    for (const c of cur[1]) cur[0].classList.remove(c);
  }
}

function setStyleProp(el: HTMLElement, prop: string, rawVal: string) {
  if (IMPORTANT_REG.test(rawVal)) {
    el.style.setProperty(prop, rawVal.replace(IMPORTANT_REG, ""), "important");
  } else {
    el.style.setProperty(prop, rawVal);
  }
}

export function _portal_style_add(el: HTMLElement, decls: string) {
  for (const [prop, val] of parseStyleDecls(decls)) {
    if (MARKO_DEBUG && el.style.getPropertyValue(prop)) {
      throw new Error(
        `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
      );
    }
    setStyleProp(el, prop, val);
  }
}

export function _portal_style_remove(el: HTMLElement, decls: string) {
  for (const [prop] of parseStyleDecls(decls)) {
    el.style.removeProperty(prop);
  }
}

export function _portal_style_item(
  scope: Scope,
  maskIndex: number,
  bit: number,
  el: HTMLElement,
  prop: string,
  value: unknown,
) {
  const accessor = AccessorPrefix.Portal + maskIndex;
  const mask = (scope[accessor] as number) || 0;
  if (value || value === 0) {
    if (MARKO_DEBUG && !(mask & bit) && el.style.getPropertyValue(prop)) {
      throw new Error(
        `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
      );
    }
    setStyleProp(el, prop, value + "");
    scope[accessor] = mask | bit;
  } else if (mask & bit) {
    el.style.removeProperty(prop);
    scope[accessor] = mask & ~bit;
  }
}

export function _portal_style(
  scope: Scope,
  index: number,
  el: HTMLElement,
  value: unknown,
  prevTarget?: HTMLElement | null,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertUniqueStyleProperties(value);
  }
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  const next = new Map<string, string>(str ? parseStyleDecls(str) : undefined);
  const rawPrev = scope[accessor] as
    | string
    | [HTMLElement, Map<string, string>]
    | undefined;
  if (rawPrev !== undefined) {
    const prevEl = typeof rawPrev === "string" ? prevTarget || el : rawPrev[0];
    const prevMap =
      typeof rawPrev === "string"
        ? new Map<string, string>(
            rawPrev ? parseStyleDecls(rawPrev) : undefined,
          )
        : rawPrev[1];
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
          MARKO_DEBUG &&
          !prevMap.has(prop) &&
          el.style.getPropertyValue(prop)
        ) {
          throw new Error(
            `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
          );
        }
        if (prevMap.get(prop) !== val) setStyleProp(el, prop, val);
      }
    }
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
  }
  scope[accessor] = [el, next];
}

export function _portal_style_cleanup(
  scope: Scope,
  index: number,
  el?: HTMLElement | null,
) {
  const cur = scope[AccessorPrefix.Portal + index] as
    | string
    | [HTMLElement, Map<string, string>]
    | undefined;
  if (typeof cur === "string") {
    if (cur && el) _portal_style_remove(el, cur);
  } else if (cur) {
    for (const prop of cur[1].keys()) cur[0].style.removeProperty(prop);
  }
}

export function _debug_portal_attr_add(
  el: Element,
  name: string,
  value: unknown,
) {
  assertValidAttrValue(name, value);
  if (el.hasAttribute(name)) {
    throw new Error(
      `The attribute \`${name}\` is already set on the \`<portal>\` target.`,
    );
  }
  _attr(el, name, value);
}

export function _portal_attr(
  scope: Scope,
  maskIndex: number,
  bit: number,
  el: Element,
  name: string,
  value: unknown,
) {
  if (MARKO_DEBUG) {
    assertValidAttrValue(name, value);
  }
  const accessor = AccessorPrefix.Portal + maskIndex;
  const mask = (scope[accessor] as number) || 0;
  if (normalizeAttrValue(value) != null) {
    if (MARKO_DEBUG && !(mask & bit) && el.hasAttribute(name)) {
      throw new Error(
        `The attribute \`${name}\` is already set on the \`<portal>\` target.`,
      );
    }
    _attr(el, name, value);
    scope[accessor] = mask | bit;
  } else if (mask & bit) {
    el.removeAttribute(name);
    scope[accessor] = mask & ~bit;
  }
}

type PortalEventHandler = (ev: Event, target: Element) => void;
type PortalEventSlot = [
  el: Element | null,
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
  if (!el) return;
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
  el: Element | null | undefined,
  type: string,
  handler: PortalEventHandler | false | null | undefined,
) {
  const accessor = AccessorPrefix.Portal + index;
  if (MARKO_DEBUG) {
    assertHandlerIsFunction(
      "on" + type[0].toUpperCase() + type.slice(1),
      handler,
    );
  }
  const slot = scope[accessor] as PortalEventSlot | undefined;
  if (slot) {
    if (el && slot[0] !== el) {
      detachPortalEventSlot(slot);
      slot[0] = el;
      attachPortalEventSlot(el, type, slot);
    }
    slot[2] = handler;
  } else {
    const newSlot: PortalEventSlot = [el || null, type, handler];
    if (el) attachPortalEventSlot(el, type, newSlot);
    scope[accessor] = newSlot;
    trackCleanup(scope, {
      delete(s) {
        const cur = s[accessor] as PortalEventSlot | undefined;
        if (cur) detachPortalEventSlot(cur);
      },
    });
  }
}

export function _portal_on_move(scope: Scope, index: number, el: Element) {
  const slot = scope[AccessorPrefix.Portal + index] as
    | PortalEventSlot
    | undefined;
  if (slot && slot[0] !== el) {
    detachPortalEventSlot(slot);
    slot[0] = el;
    attachPortalEventSlot(el, slot[1], slot);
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
  template?: string | 0,
  walks?: string | 0,
  setup?: SetupFn | 0,
) {
  const renderer = _content("", template, walks, setup)();
  return (scope: Scope, el: Element) => {
    if (MARKO_DEBUG) assertPortalBodyTarget(el);
    const branch = createAndSetupBranch(
      scope[AccessorProp.Global],
      renderer,
      scope,
      el,
    );
    insertBranchBefore(branch, el, null);
    trackCleanup(branch, portalBranchCleanup);
    return branch;
  };
});

export function _portal_move(scope: Scope, accessor: string, el: Element) {
  // Fresh setup supplies the renderer. Resume already put the branch here.
  const branch = scope[accessor] as BranchScope | ReturnType<typeof _portal>;
  if (typeof branch === "function") {
    scope[accessor] = branch(scope, el);
  } else if (branch[AccessorProp.StartNode].parentNode !== el) {
    if (MARKO_DEBUG) assertPortalBodyTarget(el);
    insertChildNodes(
      el,
      null,
      branch[AccessorProp.StartNode],
      branch[AccessorProp.EndNode],
    );
  }
}

function assertPortalBodyTarget(el: Element) {
  if (el === document.documentElement) {
    throw new Error(
      'A `<portal>` targeting `"html"` cannot have body content; only attributes, classes, styles, and event handlers are supported on `<html>`.',
    );
  }
}
