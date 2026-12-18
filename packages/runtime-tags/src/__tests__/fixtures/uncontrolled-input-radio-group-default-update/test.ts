import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// The picked group pins that a pick survives the default moving to a radio
// already there, and gives way to a radio created with the default.
function pickGuest(document: Document) {
  document.querySelector<HTMLElement>("[name=picked][value=guest]")!.click();
}

function move(document: Document) {
  document.getElementById("move")!.click();
}

function add(document: Document) {
  document.getElementById("add")!.click();
}

// The created radio's `checked` was assigned, so it outlives its attribute.
function removeCreatedDefault(document: Document) {
  document
    .querySelector("[name=untouched][value=owner]")!
    .removeAttribute("checked");
}

export const config: TestConfig = {
  steps: [{}, pickGuest, move, add, named(removeCreatedDefault)],
};
