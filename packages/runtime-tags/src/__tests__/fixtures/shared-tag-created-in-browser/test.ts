import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, increment, toggle, incrementLast, toggle, increment],
};

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}

function increment(document: Document) {
  document.querySelector("button")!.click();
}

function incrementLast(document: Document) {
  document.querySelectorAll("button")[1].click();
}
