import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A tag passes its own function with filled references to the content it calls, whose `<await>`
// hands it to a child once settled: the later flush's bind hops up through the content's owner.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { title: "a", promise: Promise.resolve("p") },
    navigate(() => ({ title: "b", promise: resolveAfter("q") })),
    call,
  ],
};
