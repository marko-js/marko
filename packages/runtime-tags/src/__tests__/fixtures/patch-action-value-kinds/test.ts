import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLElement>(selector)!.click();
}

// Under patches, an action calls whatever function its value is when called: a `<const>`, one
// from a parent section, one state picks, a parent's passed to a child, and in
// a branch the client creates.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    click("button.const"),
    click("button.picked"),
    click("button.flip"),
    click("button.picked"),
    click("button.section"),
    click("button.child"),
    click("button.show"),
    click("button.created"),
    {},
    click("button.const"),
  ],
};
