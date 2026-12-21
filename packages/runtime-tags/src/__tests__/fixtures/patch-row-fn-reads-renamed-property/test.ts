import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}
function select(document: Document) {
  document.querySelector<HTMLButtonElement>(".select")!.click();
}

// `name` is `user.name`, which the button reads too: a patch writes it once, and the
// open card's text follows.
export const config: TestConfig = {
  patches: true,
  steps: [
    { users: [{ id: 1, name: "Ada" }] },
    open,
    { users: [{ id: 1, name: "Bob" }] },
    select,
  ],
};
