import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag passes its own function with filled references to the content it calls, whose rows
// read it beside their own state: the patch writes each row's function, whose bind hops up
// through the row and the content's owner.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
