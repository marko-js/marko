import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A loop row inside an `<if>` passes a function reading its item to a `<define>` body, whose
// effect stores it: the function's filled reference is in the row, which is not up the body's owners.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { show: true, items: ["a"] },
    { show: true, items: ["b"] },
    call,
    { show: true, items: ["b"] },
    call,
    { show: true, items: ["c"] },
    call,
  ],
};
