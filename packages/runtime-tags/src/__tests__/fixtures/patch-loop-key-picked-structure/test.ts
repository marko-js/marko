import type { TestConfig } from "../../main.test";

const add = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.add")!.click();
};

const box = (document: Document) => {
  const boxes = document.querySelectorAll<HTMLButtonElement>("button.box");
  boxes[boxes.length - 1].click();
};

// What a row picks by its key alone (a loop, a `<define>` tag, a child's content, a branch, a
// `<return>` change handler), in a loop one call passes client state and the other an input.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a" }, { id: "b" }] },
    add,
    { items: [{ id: "b" }, { id: "c" }] },
    box,
    { items: [{ id: "c" }, { id: "a" }, { id: "b" }] },
    box,
  ],
};
