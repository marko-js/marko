import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// Content the call's state selects holds a call whose child picks content of its own:
// the client renders that call, so the picked content ships no shell either.
export const config: TestConfig = {
  patches: true,
  steps: [{ href: "/a" }, toggle, { href: "/b" }, toggle, { href: "/c" }],
};
