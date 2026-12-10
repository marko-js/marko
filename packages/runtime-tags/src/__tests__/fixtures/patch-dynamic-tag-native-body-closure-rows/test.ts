import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// A native dynamic tag's body in each row renders content owned by the row: it reads its closures after a patch.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false }, rows: [1, 2] } } },
    navigate(() => ({
      $global: { data: { filters: { on: true }, rows: [1, 2] } },
    })),
    click,
  ],
};
