import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: [
    page(1),
    page(2),
    navigate(page(3), undefined, (document: Document) => {
      document.querySelector("a")!.click();
    }),
  ],
};

function page(count: number) {
  return { $global: { data: { count }, serializedGlobals: ["data"] } };
}
