import type { TestConfig } from "../../main.test";

async function load(document: Document) {
  document.querySelector("button")!.click();
  // The flush's frame, then the frame a placeholder would show in.
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function settle(document: Document) {
  (document.defaultView as any).settle("second");
  await new Promise(setImmediate);
}

// An action whose `.pending` the template renders shows its act as pending, as a
// draft would: the `<await>` body already shown stays while its value pends.
export const config: TestConfig = {
  steps: [{}, load, settle],
};
