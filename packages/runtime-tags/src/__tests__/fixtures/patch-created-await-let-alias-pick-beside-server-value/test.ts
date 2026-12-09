import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// An `<await>` body a patch creates, whose `<let>` from its value, destructured into
// `<const>`s, derives a pick that joins a server value.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, a: "A", o: Promise.resolve({ k: "k", v: true }) },
    { show: true, a: "A", o: Promise.resolve({ k: "k", v: true }) },
    click,
    { show: true, a: "B", o: Promise.resolve({ k: "j", v: true }) },
    { show: false, a: "B", o: Promise.resolve({ k: "j", v: true }) },
    { show: true, a: "C", o: Promise.resolve({ k: "l", v: true }) },
  ],
};
