import type { TestConfig } from "../../main.test";

const send = (document: Document) => {
  document.querySelector<HTMLButtonElement>("div div button")!.click();
};

// Content the call passes beside client state for the param selecting where the
// child renders it: the client renders that structure, so no patch creates the content.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, send, { title: "b" }, send, { title: "c" }],
};
