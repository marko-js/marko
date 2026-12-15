import type { TestConfig } from "../../main.test";

async function load(document: Document) {
  document.querySelector("button")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function settle(name: string) {
  return async (document: Document) => {
    (document.defaultView as any)[name]("inner");
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(setImmediate);
  };
}

// An act lasts through the render of its update and every `<await>` it starts,
// nested ones too: the inner value, pending when the outer one renders, keeps the
// action pending until it settles.
export const config: TestConfig = {
  steps: [{}, load, settle("settleOuter"), settle("settleInner")],
};
