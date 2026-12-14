import type { TestConfig } from "../../main.test";

const pick = (document: Document) => {
  document.querySelector("button")!.click();
};

// A child's handler reading client state only when called, chosen by `input.mode`: main makes
// it anew when `mode` changes, so a patch changing `mode` must too, or the button keeps running
// the other function. No step changes another input alone: main's plain build passes the root
// template's input unchecked, so its client render makes the handler anew on every input update,
// while the patched page keeps it as long as `mode` stays.
export const config: TestConfig = {
  patches: true,
  steps: [{ mode: "a" }, pick, { mode: "b" }, pick, { mode: "a" }, pick],
};
