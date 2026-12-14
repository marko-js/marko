import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A `<define>` body holds its function in a `<const>`, nests it in a second one and returns a
// member of that; its caller passes the function to a child whose effect stores it, beside a label.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
