import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")!.click();
}

function assertCancelled(document: Document) {
  const render = (document.defaultView as any).M._;
  for (const id in render.p) {
    if (render.p[id].m) throw new Error("Destroyed try retained resume");
  }
}

function assertDrained(document: Document) {
  const render = (document.defaultView as any).M._;
  if (render.l || render.p || render.x)
    throw new Error("Retained detached reorder body");
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    click,
    click,
    named(assertCancelled),
    flush,
    wait,
    named(assertDrained),
  ],
};
