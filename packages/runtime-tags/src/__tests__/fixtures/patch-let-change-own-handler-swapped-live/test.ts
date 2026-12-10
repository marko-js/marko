import type { TestConfig } from "../../main.test";

// A controlled `<let>`'s handler is its own branch's client state, which the client
// swaps: a patch pairing the live branch leaves it, binding the server's only where it
// creates the branch.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, title: "a" },
    clickSwap,
    { show: true, title: "b" },
    clickInc,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>(".swap")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}
