import type { TestConfig } from "../../main.test";

const toggle = (document: Document) =>
  document.querySelector("button")!.click();

export const config: TestConfig = {
  steps: [
    { user: { id: 1, address: { city: "Rome", street: "Via Appia" } } },
    toggle,
    toggle,
  ],
};
