import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};

export const config: TestConfig = {
  equivalent: false,
  steps: [{ a: "A", x: true }, inc, { a: "B", x: false }, { a: "C", x: true }],
};
