import assert from "assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// An uncontrolled textarea patch updates the default and keeps what the textarea
// shows, as a client render does.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  // A patch keeps what a field shows, where a fresh render shows its new default.
  compare_defaults: true,
  steps: [{ name: "Marko" }, { name: "Six" }, named(assertDefaultValue)],
};

function assertDefaultValue(document: Document) {
  assert.strictEqual(
    document.querySelector("textarea")!.defaultValue,
    "[AB]Six[!]",
  );
}
