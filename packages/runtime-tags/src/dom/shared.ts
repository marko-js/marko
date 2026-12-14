// Only the portal feature writes the latch. Native writers and branch
// replacement keep their exclusive-ownership fast paths in other bundles.
export let sharedTargets: 1 | undefined;
export function enableSharedTargets() {
  sharedTargets = 1;
}

export let sharedChildren: 1 | undefined;
export function enableSharedChildren() {
  sharedChildren = 1;
}

// The first external write snapshots just the names the native tag owns.
// The same three expandos are seeded by the server's trailing script.
export interface SharedElement extends HTMLElement {
  "0c"?: string[];
  "0s"?: string[];
  "0a"?: Set<string>;
}

// A full attribute writer and a portal must both be reachable before
// there is anything to preserve. Item-level writers already compose.
let wholeAttrs: 1 | undefined;
export function withWholeAttrs<T>(fn: T) {
  wholeAttrs = 1;
  return fn;
}

export function _portal_claim(element: Element) {
  if (sharedTargets && wholeAttrs) {
    const el = element as SharedElement;
    el["0c"] ||= Array.from(el.classList);
    el["0s"] ||= Array.from(el.style);
    el["0a"] ||= new Set(el.getAttributeNames());
  }
}

export const mergeClass = /*@__PURE__*/ withWholeAttrs(function (
  el: SharedElement,
  value: string,
) {
  const prev = el["0c"]!;
  el["0c"] = value.split(/\s+/);
  for (const token of el.classList) {
    if (!prev.includes(token)) value += (value && " ") + token;
  }
  return value;
});
