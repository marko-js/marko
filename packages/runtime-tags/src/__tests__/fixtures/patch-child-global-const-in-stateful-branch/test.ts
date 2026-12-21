import type { TestConfig } from "../../main.test";

const g = (label: string) => ({
  $global: { data: { filters: { label } }, serializedGlobals: ["data"] },
});
const click = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();

// A child whose `<try>` body reads its own `<const>` of `$global` renders in a branch client state
// picks, which it cannot see: patches changing the key update it, before and after the client
// creates it anew.
export const config: TestConfig = {
  patches: true,
  steps: [g("a"), g("b"), g("c"), click, click, g("d")],
};
