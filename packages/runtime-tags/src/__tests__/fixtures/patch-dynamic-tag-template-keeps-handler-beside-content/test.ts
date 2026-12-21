import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// Beside the content the template keeps, its handler has nothing of its own to bring.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, title: "a", note: "a" },
    { on: true, title: "b", note: "b" },
    click,
    { on: true, title: "b", note: "c" },
  ],
};
