import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A controlled `<let>` takes a child's returned function with filled references: its fill binds the
// function to its owner below the `<let>`'s scope, so a call reads the child's param.
export const config: TestConfig = {
  patches: true,
  // The output is a handler's write; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
