import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created `<await>` body's call takes the owner state its `<define>` returns:
// the body's tag variable renders it beside the settled value.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, promise: Promise.resolve("p") },
    { show: true, promise: Promise.resolve("q") },
    inc,
    { show: true, promise: Promise.resolve("r") },
    { show: false, promise: Promise.resolve("s") },
    { show: true, promise: Promise.resolve("t") },
    inc,
  ],
};
