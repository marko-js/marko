import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// The document catches a try inside a `<try @placeholder>` whose body never suspended, so it has
// no await counter; a patch binds into the caught body's rows, and the page stays usable.
export const config: TestConfig = {
  patches: true,
  // The caught try keeps its `@catch`, where a fresh document renders the body.
  skip_fresh_render: true,
  steps: () => [
    {
      show: true,
      items: [{ id: "a", label: "A1" }],
      boom: true,
      late: Promise.resolve("l1"),
    },
    navigate(() => ({
      show: true,
      items: [
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ],
      boom: false,
      late: Promise.resolve("l2"),
    })),
    click(".call", 0),
    shows("nothing held"),
  ],
};
