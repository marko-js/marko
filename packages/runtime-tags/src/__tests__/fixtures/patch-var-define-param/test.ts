import assert from "assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button")!.click();

// A tag var fed by a `<define>` body param the client feeds beside a root
// param: the var wires by the body param's group, not the root's.
export const config: TestConfig = {
  patches: true,
  steps: [{ suffix: "a" }, click, named(assertVarFollowsState)],
};

function assertVarFollowsState(document: Document) {
  assert.strictEqual(
    document.querySelector("span")!.textContent +
      "|" +
      document.querySelector("p")!.textContent,
    "1a|[1a]",
  );
}
