import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A `<define>` body calls itself and stores the function the inner call returns: a patch changing
// only the outer call's param leaves that effect alone, and one changing the inner's re-runs it.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { label: "a", childLabel: "x" },
    { label: "b", childLabel: "x" },
    call,
    { label: "b", childLabel: "y" },
    call,
  ],
};
