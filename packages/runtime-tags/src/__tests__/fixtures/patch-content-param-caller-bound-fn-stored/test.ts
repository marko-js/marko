import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag hands its caller's function with filled references to the caller's content as a param,
// which stores it: the bind hops up the content's owner to the caller.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
