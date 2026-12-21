import type { TestConfig } from "../../main.test";

// Text under an `<if>` in a loop reads a child's tag variable (with a valueChange), the loop
// item and an input member: a created branch calls `_patch_subscribe` for the input alone.
export const config: TestConfig = {
  patches: true,
  steps: [
    { tally: [1, 2], type: "a", settled: 10 },
    { tally: [1, 2, 3], type: "a", settled: 20 },
    click,
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
