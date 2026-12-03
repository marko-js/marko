import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("#t")!.click();
};

// A `<define>` call that input shows runs its effect once, and a click toggling
// the call's `<if>` doesn't run it again.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ show: false, label: "a" }, { show: true, label: "b" }, click],
};
