import type { TestConfig } from "../../main.test";

// A layout holding `<html>` gets state from the template that renders it:
// content it hands a known child renders when that state reaches the child.
export const config: TestConfig = {
  // A full-document template cannot client-mount into a body.
  skip_csr: true,
  steps: [{}, click("button"), click("button"), click("button")],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
