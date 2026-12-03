import type { TestConfig } from "../../main.test";

// A layout holding `<html>` gets state from the template that renders it: an
// `<if>` in it reads that state with input.
export const config: TestConfig = {
  // A full-document template cannot client-mount into a body.
  skip_csr: true,
  steps: [{ show: true, b: 10 }, click("button"), click("button")],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
