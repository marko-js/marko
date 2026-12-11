import type { TestConfig } from "../../main.test";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    click("toggle-open"),
    click("inc"),
    click("toggle-active"),
    click("swap-target"),
    click("inc"),
    click("swap-target"),
    click("toggle-open"),
  ],
};
