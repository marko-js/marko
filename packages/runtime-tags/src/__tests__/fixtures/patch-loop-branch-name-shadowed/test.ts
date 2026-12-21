import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A branch takes a name from its row's value and reads it where a loop's param hides that
// value, so the row declares the name, and a patch writes it from there.
export const config: TestConfig = {
  patches: true,
  steps: [
    { users: [{ id: 1, name: "Ann" }], labels: ["!"] },
    { users: [{ id: 1, name: "Bob" }], labels: ["!"] },
    toggle,
    { users: [{ id: 1, name: "Cy" }], labels: ["!", "?"] },
    toggle,
  ],
};
