import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};

export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { label: "b" }, inc, { label: "c" }],
};
