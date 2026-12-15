import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag hands the content it calls content its caller defines, which that content renders:
// the rendered content's entry hops up through the calling content's owner, which the
// rendered content's handler reads.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, { title: "c" }, call],
};
