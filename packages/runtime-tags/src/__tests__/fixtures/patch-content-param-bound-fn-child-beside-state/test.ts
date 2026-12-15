import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag passes its own function with filled references to the content it calls, which hands
// it to a child reading it beside the child's own state: the patch writes it in the child,
// whose bind hops up through the content's owner.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
