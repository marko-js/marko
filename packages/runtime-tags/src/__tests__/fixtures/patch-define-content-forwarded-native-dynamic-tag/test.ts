import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// A `<define>` passed as `content` to a tag that renders it with a native dynamic tag, in a
// scope a patch creates: the patch binds the `<define>`'s content to its owner.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { on: false, label: "a" } } },
    navigate(() => ({ $global: { data: { on: true, label: "b" } } })),
    click,
  ],
};
