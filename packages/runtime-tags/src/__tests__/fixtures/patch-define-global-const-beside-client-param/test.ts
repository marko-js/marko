import type { TestConfig } from "../../main.test";

const g = (label: string) => ({
  $global: {
    data: { filters: { fail: true, label } },
    serializedGlobals: ["data"],
  },
});
const bump = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button.bump")!.click();

// A `<define>` body's `<try>` body reads a `<const>` of `$global` beside a param its caller passes
// client state: a patch renders the read there, so no page subscribes an id the client may not keep.
export const config: TestConfig = {
  patches: true,
  steps: [g("a"), g("b"), bump, g("c")],
};
