import type { TestConfig } from "../../main.test";

// A client choice of tag also controls the content returned from that call.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("p button")!.click(),
    (document: Document) => document.getElementById("toggle")!.click(),
    { show: true, label: "c" },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("p button")!.click(),
    { show: false, label: "d" },
    { show: true, label: "e" },
  ],
};
