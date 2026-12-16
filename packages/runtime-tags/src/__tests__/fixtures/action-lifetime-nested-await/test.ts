import type { TestConfig } from "../../main.test";

// The act stays open until the inner await settles, even though
// the outer await has already rendered.
export const config: TestConfig = {
  steps: [{}, load, settle("settleOuter"), settle("settleInner")],
};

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
