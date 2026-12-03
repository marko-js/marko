import type { TestConfig } from "../../main.test";

// A layout holding `<html>` gets state from the template that renders it: that
// state names the dynamic tag the layout renders.
export const config: TestConfig = {
  // A full-document template cannot client-mount into a body.
  skip_csr: true,
  steps: [{ label: "x" }, click("button"), click("button")],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
