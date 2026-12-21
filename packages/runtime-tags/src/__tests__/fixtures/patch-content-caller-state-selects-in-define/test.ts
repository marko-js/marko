import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>("div + button")!.click();
};

// A `<define>` body renders the content in structure the call's state selects:
// the client renders it, so no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, toggle, { title: "b" }, toggle, { title: "c" }],
};
