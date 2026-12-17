import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

function assertStreamReleased(document: Document) {
  const render = (document.defaultView as any).M.s;
  if (render.w || render.m)
    throw new Error("The class stream kept the tags render alive");
}

function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, flush, wait, named(assertStreamReleased), click],
};
