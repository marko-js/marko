import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// As `patch-created-define-let-derived-beside-alias`, the alias join read by an inner
// `<define>` (nested composition).
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, o: "o", b: "b", f: true },
    { show: true, o: "o", b: "b", f: true },
    click,
    { show: true, o: "p", b: "b", f: true },
    { show: false, o: "p", b: "b", f: true },
    { show: true, o: "q", b: "b", f: true },
    click,
  ],
};
