import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A client throw in the restored body renders the child's catch with the latest parameter.
export const config: TestConfig = {
  patches: "POST",
  steps: [{ label: "a" }, { label: "b" }, click, click, { label: "c" }],
};
