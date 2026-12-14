import type { TestConfig } from "../../main.test";

// A `@catch` reading a `$global` key the page serializes: a patch creates it from its shell,
// as every `@catch`, and it follows a later change.
export const config: TestConfig = {
  patches: true,
  steps: [
    { msg: "a", $global: globals("g1") },
    { fail: true, msg: "b", $global: globals("g2") },
    { fail: true, msg: "c", $global: globals("g3") },
  ],
};

function globals(label: string) {
  return { label, serializedGlobals: ["label"] };
}
