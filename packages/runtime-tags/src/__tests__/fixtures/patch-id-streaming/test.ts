import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import {
  named,
  navigate,
  resolveAfter,
  rejectAfter,
  wait,
} from "../../utils/resolve";
// Ids stay unique and linked as navigations stream rows, catch errors and recover.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  equivalent: false,
  steps: () => [
    { promise: resolveAfter([{ key: "a" }, { key: "b" }]) },
    wait,
    named(checkIds),
    navigate(next1, named(checkIds)),
    named(checkIds),
    navigate(next2, named(checkIds)),
    named(checkIds),
    navigate(next3, named(checkIds)),
  ],
};

function checkIds(document: Document) {
  const seen = new Set<string>();
  for (const element of document.querySelectorAll("[id]")) {
    assert(!seen.has(element.id), "duplicate id: " + element.id);
    seen.add(element.id);
  }
  for (const input of document.querySelectorAll<HTMLInputElement>(
    "input[id]",
  )) {
    assert.equal(input.labels?.length, 1, input.outerHTML);
    const ref = input.getAttribute("aria-describedby");
    if (ref) assert(document.getElementById(ref), "missing reference: " + ref);
  }
}

function next1() {
  return { promise: resolveAfter([{ key: "b" }, { key: "c" }]) };
}

function next2() {
  return { promise: rejectAfter(new Error("caught")) };
}

function next3() {
  return { promise: resolveAfter([{ key: "d" }, { key: "b" }]) };
}
