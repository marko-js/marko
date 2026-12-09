import type { TestConfig } from "../../main.test";

function choose(document: Document) {
  const select = document.querySelector<HTMLSelectElement>(".chosen")!;
  select.value = "top";
  select.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

// A patch moves two selects' default, and each keeps what it shows: the old choice
// while left alone, then the user's on the one changed.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the new page shows its default.
  compare_defaults: true,
  steps: [{ sort: "new" }, { sort: "old" }, choose, { sort: "new" }],
};
