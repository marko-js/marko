import type { TestConfig } from "../../main.test";

async function clickPlain(document: Document) {
  document.querySelector<HTMLElement>("a.plain")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function type(document: Document) {
  document.querySelector("button")!.click();
}

// A link's handlers record their changes on its dispatch act only while they
// run: a change after them stays outside any act when a patch claims the act.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: [{ q: "a" }, clickPlain, type, { q: "b" }],
};
