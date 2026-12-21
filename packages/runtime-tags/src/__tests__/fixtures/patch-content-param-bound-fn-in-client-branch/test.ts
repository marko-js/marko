import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag passes its own function with filled references to the content it calls, which reads
// it in a branch the client creates: the patch writes the function, whose bind hops up
// through the content's owner.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call, call],
};
