import type { TestConfig } from "../../main.test";

function click(sel: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(sel)!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    click(".hit"),
    click(".toggle"),
    click(".hit"),
    click(".toggle"),
    click(".hit"),
  ],
};
