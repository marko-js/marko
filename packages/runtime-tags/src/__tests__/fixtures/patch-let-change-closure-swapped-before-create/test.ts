import type { TestConfig } from "../../main.test";

// The client swaps a controlled `<let>`'s change handler, then a patch creates its
// branch: the branch calls the handler the client holds, not the server's.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, clickMode, { show: true }, clickInc],
};

function clickMode(document: Document) {
  document.querySelector<HTMLButtonElement>(".mode")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}
