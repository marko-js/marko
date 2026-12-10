import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created `<if>` body's `<let>`, destructured into `<const>`s, derives a pick that joins a
// server value; the pick is read as a closure in a nested `<if>`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, a: "A", o: { k: "k", v: true } },
    { show: true, a: "A", o: { k: "k", v: true } },
    click,
    { show: true, a: "B", o: { k: "j", v: true } },
    { show: false, a: "B", o: { k: "j", v: true } },
    { show: true, a: "C", o: { k: "l", v: true } },
    click,
  ],
};
