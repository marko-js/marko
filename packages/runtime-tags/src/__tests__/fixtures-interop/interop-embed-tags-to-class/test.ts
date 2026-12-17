import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  embedded: true,
  skip_csr: true,
  steps: [
    {},
    function click(document: Document) {
      document.querySelector<HTMLButtonElement>("#tags")!.click();
      document.querySelector<HTMLButtonElement>("#class")!.click();
    },
  ],
};
