import type { TestConfig } from "../../main.test";

async function save(document: Document) {
  document.querySelector("button")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function call(name: string) {
  return async (document: Document) => {
    (document.defaultView as any)[name]("second");
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(setImmediate);
  };
}

// What an `async` action changes after an `await`, while its promise is pending,
// is the action's: the draft's later change holds with the act, and the `<await>`
// its render makes pending keeps its body and the act open until it settles.
export const config: TestConfig = {
  steps: [{}, save, call("resume"), call("settle")],
};
