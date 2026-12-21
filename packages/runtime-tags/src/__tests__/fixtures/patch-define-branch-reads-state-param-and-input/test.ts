import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// A `<define>` called with client state, whose branch and rows read its param and
// request data: the document renders them, then a patch removes and creates them, and
// later patches and clicks update both.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, n: 3, items: [{ id: "a" }] },
    { show: true, n: 4, items: [{ id: "a" }] },
    click,
    { show: false, n: 3, items: [] },
    { show: true, n: 2, items: [{ id: "a" }] },
    click,
    { show: true, n: 5, items: [{ id: "a" }, { id: "b" }] },
    click,
  ],
};
