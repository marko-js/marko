import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

function click(sel: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(sel)!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [{}, flush, flush, wait, click(".inc")],
};
