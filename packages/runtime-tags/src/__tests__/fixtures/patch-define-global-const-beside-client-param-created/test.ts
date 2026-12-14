import type { TestConfig } from "../../main.test";

const g = (label: string, show: boolean) => ({
  $global: { data: { filters: { label, show } }, serializedGlobals: ["data"] },
});
const bump = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button.bump")!.click();

// A patch creates the call of a `<define>` whose `<try>` body reads a `<const>` of `$global` beside
// client state: the read is the patch's to render, so no created scope subscribes it.
export const config: TestConfig = {
  patches: true,
  steps: [g("a", false), g("b", true), bump, g("c", true)],
};
