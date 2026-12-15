import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

const reject = () =>
  new Promise<never>((_, fail) => setTimeout(() => fail(new Error("x")), 1));
const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A known child or `<await>` in a `@placeholder` is off the branch path: no patch
// pairs it, so nothing forces its writes; the patch creating a `@catch` writes them.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    {
      label: "a",
      slow: resolveAfter("s1"),
      failing: reject(),
      other: Promise.resolve("o1"),
      $global: { brand: "acme", serializedGlobals: ["brand"] },
    },
    click,
    // `other` is no promise here: its settle flush would race the frame that
    // detaches its pending body while `slow` holds the patch.
    navigate(() => ({
      label: "b",
      slow: resolveAfter("s2"),
      failing: Promise.reject(new Error("x")),
      other: "o2",
      $global: { brand: "bmce", serializedGlobals: ["brand"] },
    })),
    navigate(() => ({
      label: "c",
      slow: Promise.resolve("s3"),
      failing: Promise.reject(new Error("x")),
      other: Promise.resolve("o3"),
      $global: { brand: "cmce", serializedGlobals: ["brand"] },
    })),
  ],
};
