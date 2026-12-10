import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A dynamic tag chooses the child whose `<return>` gives a function with filled references: its
// caller's write binds it to the chosen child below, so a call reads that child's param.
export const config: TestConfig = {
  patches: true,
  // The output is a handler's write; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { which: true, title: "a" },
    { which: true, title: "b" },
    call,
    { which: false, title: "c" },
    call,
  ],
};
