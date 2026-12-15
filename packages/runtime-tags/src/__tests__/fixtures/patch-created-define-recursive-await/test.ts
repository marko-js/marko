import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

// A `<define>` body that calls itself through an `<await>`, in the page and in a
// child, passes content on: a patch creating the calls ships its shells.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  // The first input's list renders nowhere, so nothing handles its rejection.
  unhandled_rejections: {
    "debug ssr": ["Error: unrendered"],
    "optimize ssr": ["Error: unrendered"],
    "debug csr": ["Error: unrendered"],
  },
  steps: () => [
    { show: false, item: list("unrendered") },
    navigate(() => ({ show: true, item: list("end") })),
  ],
};

function list(end: string) {
  return {
    label: "a",
    next: resolveAfter({ label: "b", next: rejectAfter(new Error(end)) }),
  };
}
