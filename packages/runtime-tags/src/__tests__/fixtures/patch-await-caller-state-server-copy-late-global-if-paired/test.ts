import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

const flag = { $global: { flag: true, serializedGlobals: ["flag"] } };

// A paired body whose copy settles late, `$global` fixed: an `<if>` joining the value and
// `$global` holds the client's bit with the server's, so `writeBranch` skips it.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { promise: Promise.resolve("a"), ...flag },
    wait,
    { promise: resolveAfter("c"), ...flag },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
