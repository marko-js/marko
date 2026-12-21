import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A child holds its function in a `<const>`, nests it in a second one and returns a member of
// that; its caller binds the function to its own button, in an expression the patch also changes.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
