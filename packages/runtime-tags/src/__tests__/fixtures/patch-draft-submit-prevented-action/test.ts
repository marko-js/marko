import type { TestConfig } from "../../main.test";

function type(document: Document) {
  const el = document.querySelector("input")!;
  el.value = "hello";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}

// The frame its acts are classified in, then the trailing task.
async function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

// A later prevented click whose handler starts no action ends its change with no answer.
async function link(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

async function settle(document: Document) {
  (document.defaultView as any).settle();
  await new Promise(setImmediate);
}

// A prevented submit whose handler starts an action: the draft its handler
// changed follows that action, held while it is pending and its source once
// the action is answered.
export const config: TestConfig = {
  patches: true,
  // A client render has no patch runtime to open the submit's act.
  skip_csr: true,
  steps: [{ msg: "src" }, type, submit, settle, link],
};
