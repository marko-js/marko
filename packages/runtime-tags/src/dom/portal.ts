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
  SignalKey,
} from "../common/types";
import { trackCleanup } from "./abort-signal";
import {
  _attr,
  _attr_class_names,
  insertChildNodes,
  normalizeAttrValue,
  removeChildNodes,
} from "./dom";
import { type EventSlot, setEventTarget } from "./event";
import {
  catchEnabled,
  prepareEffects,
  queueEffect,
  queueRender,
  rendering,
  runEffects,
} from "./queue";
import { _content, createBranch, setupBranch, type SetupFn } from "./renderer";
import type { RenderData } from "./resume";
import { insertBranchBefore } from "./scope";
import { _portal_claim } from "./shared";

function query(target: unknown): Element | null {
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

// Release outgoing writes during render. New owners commit in enqueue order
// after branch replacement, keyed moves and await completion, before effects.
let order = 0;
let committing: 1 | undefined;
export function _portal_commit(scope: Scope, fn: () => void) {
  // A newly mounted portal owns its nested portals before its next sibling.
  if (committing) commit(scope, fn);
  else queueRender(scope, commit, SignalKey.Unkeyed, fn, 2e9 + ++order);
}

// A conditional name may change hands without either portal unmounting.
// Release inactive names during the update and acquire new ones last.
function acquire(scope: Scope, write: () => void) {
  queueRender(scope, write, SignalKey.Unkeyed, undefined, 3e9 + ++order);
}

function commit(scope: Scope, fn: () => void) {
  if (catchEnabled) {
    for (
      let b = scope[AccessorProp.ClosestBranch];
      b;
      b = b[AccessorProp.ParentBranch]
    ) {
      if (b[AccessorProp.AwaitCounter]?.i) {
        // Let the same try that holds local effects release external writes.
        queueEffect(scope, () => runEffects(prepareEffects(fn)));
        return;
      }
    }
  }
  fn();
}

type Target = [selector: string, element: Element];
export function _portal_resolve(val?: Target) {
  return val?.[1];
}

// A selector may point into a template about to mount. Retry after
// insertion, using the usual render queue for any nested setup.
export function _portal_place(
  scope: Scope,
  target: string,
  fn: (el: Element, fresh: boolean) => void,
  key?: string,
) {
  function apply(mounted = false) {
    const entry = key && (scope[key] as Target | undefined);
    const el = entry ? entry[1] : query(target);
    if (!el && !mounted && rendering) {
      queueEffect(scope, () => {
        if (scope[AccessorProp.ClosestBranch]?.[AccessorProp.Gen] !== 0)
          runEffects(prepareEffects(() => apply(true)));
      });
    } else {
      if (MARKO_DEBUG) assertPortalElement(target, el);
      if (key && !entry) {
        _portal_claim(el!);
        scope[key] = [target, el!];
      }
      fn(el!, !entry);
    }
  }
  if (rendering) _portal_commit(scope, apply);
  else apply();
}

// A branch already carries its current location. Only attributes and
// handlers need to keep the actual match between updates.
export function _portal_with(
  scope: Scope,
  target: string,
  fn: (el: Element, fresh: boolean) => void,
  slot: number,
  detach?: (scope: Scope, el: Element) => void,
) {
  const key = AccessorPrefix.Portal + slot;
  const prev = scope[key] as Target | undefined;
  if (prev && prev[0] !== target) {
    if (detach) detach(scope, prev[1]);
    scope[key] = undefined;
  }

  _portal_place(scope, target, fn, key);
}

export function _portal_cleanup(scope: Scope, fn: (scope: Scope) => void) {
  const g = scope[AccessorProp.Global];
  const render = (self as any)[g.runtimeId as string]?.[
    g.renderId as string
  ] as RenderData | undefined;
  // Adopt this owner's inline undo on resume. The stream and branch
  // teardown now consume the same once-only callbacks.
  let id = scope[AccessorProp.Id] + "";
  let owners = render?.d;
  if (owners?.[id] === undefined) {
    owners = undefined;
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
          id = ba;
          owners = render.d ||= {};
          break;
        }
      }
    }
  }
  if (owners) {
    const entry = owners[id];
    if (entry === null) return;
    const set: Set<() => void> =
      entry instanceof Set ? entry : (owners[id] = new Set());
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
      acquire(scope, () => {
        if (MARKO_DEBUG) checkClassOverlap(el, names);
        _portal_claim(el);
        _attr_class_names(el, names, 1);
        scope[accessor] = (scope[accessor] as number) | bit;
      });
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
) {
  if (MARKO_DEBUG) assertUniqueClassNames(value);
  const accessor = AccessorPrefix.Portal + index;
  const str = toDelimitedString(value, " ", stringifyClassEntry);
  const next = str ? str.split(/\s+/).filter(Boolean) : [];
  const raw = scope[accessor] as string | string[] | undefined;
  const prev = typeof raw === "string" ? raw.split(" ") : raw;
  if (prev) {
    for (const c of prev) if (!next.includes(c)) el.classList.remove(c);
  }
  for (const c of next) {
    if (!prev?.includes(c)) {
      acquire(scope, () => {
        if (MARKO_DEBUG) checkClassOverlap(el, c);
        _portal_claim(el);
        el.classList.add(c);
      });
    }
  }
  scope[accessor] = next;
}

export function _portal_class_cleanup(
  scope: Scope,
  index: number,
  el: Element,
) {
  const accessor = AccessorPrefix.Portal + index;
  const cur = scope[accessor] as string | string[] | undefined;
  if (typeof cur === "string") _attr_class_names(el, cur, 0);
  else if (cur) for (const c of cur) el.classList.remove(c);
  scope[accessor] = undefined;
}

function setStyleProp(el: HTMLElement, prop: string, rawVal: string) {
  if (IMPORTANT_REG.test(rawVal)) {
    el.style.setProperty(prop, rawVal.replace(IMPORTANT_REG, ""), "important");
  } else {
    el.style.setProperty(prop, rawVal);
  }
}

export function _portal_style_add(el: HTMLElement, decls: string) {
  for (const [prop, val] of parseStyleDecls(decls)) addStyle(el, prop, val);
}

function addStyle(el: HTMLElement, prop: string, val: string) {
  _portal_claim(el);
  if (MARKO_DEBUG && el.style.getPropertyValue(prop)) {
    throw new Error(
      `The style property \`${prop}\` is already set on the \`<portal>\` target.`,
    );
  }
  setStyleProp(el, prop, val);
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
    if (mask & bit) setStyleProp(el, prop, value + "");
    else
      acquire(scope, () => {
        addStyle(el, prop, value + "");
        scope[accessor] = (scope[accessor] as number) | bit;
      });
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
) {
  if (MARKO_DEBUG) assertUniqueStyleProperties(value);
  const accessor = AccessorPrefix.Portal + index;
  const str = toDelimitedString(value, ";", stringifyStyleEntry);
  const next = new Map<string, string>(str ? parseStyleDecls(str) : undefined);
  const raw = scope[accessor] as string | Map<string, string> | undefined;
  const prev = typeof raw === "string" ? new Map(parseStyleDecls(raw)) : raw;
  if (prev) {
    for (const prop of prev.keys())
      if (!next.has(prop)) el.style.removeProperty(prop);
  }
  for (const [prop, val] of next) {
    if (!prev?.has(prop)) acquire(scope, () => addStyle(el, prop, val));
    else if (prev.get(prop) !== val) setStyleProp(el, prop, val);
  }
  scope[accessor] = next;
}

export function _portal_style_cleanup(
  scope: Scope,
  index: number,
  el: HTMLElement,
) {
  const accessor = AccessorPrefix.Portal + index;
  const cur = scope[accessor] as string | Map<string, string> | undefined;
  if (typeof cur === "string") _portal_style_remove(el, cur);
  else if (cur) for (const prop of cur.keys()) el.style.removeProperty(prop);
  scope[accessor] = undefined;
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
    if (mask & bit) _attr(el, name, value);
    else
      acquire(scope, () => {
        _portal_claim(el);
        if (MARKO_DEBUG) _debug_portal_attr_add(el, name, value);
        else _attr(el, name, value);
        scope[accessor] = (scope[accessor] as number) | bit;
      });
  } else if (mask & bit) {
    el.removeAttribute(name);
    scope[accessor] = mask & ~bit;
  }
}

export function _portal_on(
  scope: Scope,
  index: number,
  el: Element | undefined,
  type: string,
  handler: EventSlot[2],
) {
  if (MARKO_DEBUG) {
    assertHandlerIsFunction(
      "on" + type[0].toUpperCase() + type.slice(1),
      handler,
    );
  }
  const accessor = AccessorPrefix.Portal + index;
  let slot = scope[accessor] as EventSlot | undefined;
  if (slot) {
    slot[2] = handler;
  } else {
    const event: EventSlot = [undefined, type, handler];
    scope[accessor] = slot = event;
    trackCleanup(scope, {
      delete() {
        setEventTarget(event);
      },
    });
  }
  if (el) setEventTarget(slot, el);
}

export function _portal_on_move(scope: Scope, index: number, el: Element) {
  const slot = scope[AccessorPrefix.Portal + index] as EventSlot | undefined;
  if (slot) setEventTarget(slot, el);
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
    const branch = createBranch(
      scope[AccessorProp.Global],
      renderer,
      scope,
      el,
    );
    insertBranchBefore(branch, el, null);
    trackCleanup(branch, portalBranchCleanup);
    const prev = committing;
    committing = 1;
    try {
      return setupBranch(renderer, branch);
    } finally {
      committing = prev;
    }
  };
});

export const _portal_move = /*@__PURE__*/ withBranches(function _portal_move(
  scope: Scope,
  accessor: string,
  el: Element,
) {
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
});

function assertPortalBodyTarget(el: Element) {
  if (el === document.documentElement) {
    throw new Error(
      'A `<portal>` targeting `"html"` cannot have body content; only attributes, classes, styles, and event handlers are supported on `<html>`.',
    );
  }
}
