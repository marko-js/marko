import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A class joining client state with a server value stays the client's join: a
// patch writes the server member and re-runs it, never the class.
export const config: TestConfig = {
  patches: true,
  steps: [{ active: false }, click, { active: true }, click, { active: false }],
};
