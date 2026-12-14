import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag passes its own function with filled references to the content it calls, which reads
// it beside its own state: the patch writes the function, whose bind hops up through the
// content's owner, for the client's render after a click.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
