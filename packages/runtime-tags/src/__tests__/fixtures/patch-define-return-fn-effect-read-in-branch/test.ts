import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// An `<if>` body stores the function a `<define>` body returns beside a value named as the body's
// param, the function's filled reference: a patch changing only that value leaves the effect alone.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { title: "a", other: "x", show: true },
    { title: "a", other: "y", show: true },
    call,
    { title: "b", other: "y", show: true },
    call,
  ],
};
