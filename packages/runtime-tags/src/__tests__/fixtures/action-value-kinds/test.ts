import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLElement>(selector)!.click();
}

// An action calls the function its value is as it's called: a `<const>`, a parent
// section's, state's pick, a parent's passed to a child, one in a created branch.
export const config: TestConfig = {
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
  ],
};
