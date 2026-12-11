import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates holds a dynamic `<style>` reading its value, and the client
// settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("red") },
    wait,
    navigate(slowCopy),
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, label: "b", promise: resolveAfter("SECRET_blue") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
