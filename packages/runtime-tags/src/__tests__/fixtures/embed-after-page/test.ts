import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function start(document: Document) {
  document.querySelector<HTMLButtonElement>("#start")!.click();
}
function click(document: Document) {
  for (const button of document.querySelectorAll<HTMLButtonElement>(".counter"))
    button.click();
}
function remove(document: Document) {
  document.querySelector("div")!.remove();
}
function removePageContent(document: Document) {
  document.querySelector("section")!.remove();
}
function assertEmbedRemoved(document: Document) {
  const renders = (document.defaultView as any).M;
  if (renders.child || !renders._ || renders._.m)
    throw new Error("The page and embed must have separate lifetimes");
}

export const config: TestConfig = {
  steps: [
    {},
    start,
    click,
    remove,
    click,
    removePageContent,
    named(assertEmbedRemoved),
  ],
  skip_csr: true,
  skip_parity: true,
};
