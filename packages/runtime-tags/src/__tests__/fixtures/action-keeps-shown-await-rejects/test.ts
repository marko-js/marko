import type { TestConfig } from "../../main.test";

async function load(document: Document) {
  document.querySelector("button")!.click();
  // The flush's frame, then the frame a placeholder would show in.
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function fail(document: Document) {
  (document.defaultView as any).fail(new Error("refused"));
  await new Promise(setImmediate);
}

// A body kept on screen while an act shows it is pending gives way to the
// `@catch` when its value rejects, as a placeholder would have.
export const config: TestConfig = {
  steps: [{}, load, fail],
};
