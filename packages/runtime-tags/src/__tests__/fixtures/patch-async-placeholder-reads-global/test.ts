import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// A `@placeholder` reading a fill and a `$global` key the page serializes renders on the
// client, as no patch creates one: it stays off the branch path a `@catch` is on.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { label: "first", promise: Promise.resolve("hi"), $global: globals("a") },
    navigate(second),
  ],
};

function second() {
  return {
    label: "second",
    promise: resolveAfter("slow"),
    $global: globals("b"),
  };
}

function globals(brand: string) {
  return { brand, serializedGlobals: ["brand"] };
}
