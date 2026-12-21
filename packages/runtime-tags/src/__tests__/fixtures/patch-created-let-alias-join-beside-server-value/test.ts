import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created `<if>` body's `<let>`, destructured into `<const>`s, joins a server value in a
// value that joins another server value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, a: "A", b: "-", o: { k: "k", v: true } },
    { show: true, a: "A", b: "-", o: { k: "k", v: true } },
    click,
    { show: true, a: "B", b: "+", o: { k: "j", v: true } },
    { show: false, a: "B", b: "+", o: { k: "j", v: true } },
    { show: true, a: "C", b: "/", o: { k: "l", v: true } },
  ],
};
