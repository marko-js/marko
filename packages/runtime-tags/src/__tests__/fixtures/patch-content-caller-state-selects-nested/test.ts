import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// Content holding a call that takes content of its own, passed beside state the call
// passes the selecting param: the client renders both, so neither ships a shell.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, toggle, { title: "b" }, toggle, { title: "c" }],
};
