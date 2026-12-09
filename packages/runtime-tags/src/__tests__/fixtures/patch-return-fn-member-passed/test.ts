import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A child returns an object whose method has filled references, and its caller passes the member to
// another child that stores it: that call binds it up from the holder, then down to its owner.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
