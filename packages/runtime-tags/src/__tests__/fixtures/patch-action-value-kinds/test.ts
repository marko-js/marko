import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLElement>(selector)!.click();
}

// Under patches, an action calls the function its value is as it's called, a
// patch's created branch's included.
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
