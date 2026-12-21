import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The global change queues the script while the try waits. The next patch
// changes the label and releases that same script.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: [
    {
      label: "a",
      pending: "done",
      $global: { brand: "a", serializedGlobals: ["brand"] },
    },
    navigate(
      () => page("a"),
      () => "supersede",
    ),
    navigate(() => page("c")),
    wait,
  ],
};

function page(label: string) {
  return {
    label,
    pending: resolveAfter("done"),
    $global: { brand: "b", serializedGlobals: ["brand"] },
  };
}
