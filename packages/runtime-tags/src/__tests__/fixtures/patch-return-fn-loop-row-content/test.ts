import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A loop row's child returns a function with filled references to content the row calls, which its
// caller defines and stores it in: the bind hops down through the row to its owner.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { items: [{ id: 1, title: "a" }] },
    { items: [{ id: 1, title: "b" }] },
    call,
    { items: [{ id: 1, title: "c" }] },
    call,
  ],
};
