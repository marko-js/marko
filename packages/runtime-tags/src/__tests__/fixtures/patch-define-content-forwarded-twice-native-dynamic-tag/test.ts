import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// As patch-define-content-forwarded-native-dynamic-tag, through a tag that passes its
// `content` on to the one rendering it.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { on: false, label: "a" } } },
    navigate(() => ({ $global: { data: { on: true, label: "b" } } })),
    click,
  ],
};
