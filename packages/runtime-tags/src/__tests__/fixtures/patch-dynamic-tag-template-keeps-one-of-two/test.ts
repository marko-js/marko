import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// Of the content one object hands on, a patch sends what the kept one reads alone.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, shown: "SECRET_a", kept: "a" },
    { on: true, shown: "SECRET_bb", kept: "b" },
    { on: true, shown: "SECRET_ccc", kept: "c" },
    open,
  ],
};
