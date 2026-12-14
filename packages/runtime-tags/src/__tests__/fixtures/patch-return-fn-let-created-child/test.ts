import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// A `<let>` a patch creates with its template takes a child's returned function with filled
// references: its setup fill binds the function to its owner below the `<let>`'s scope.
export const config: TestConfig = {
  patches: true,
  // The output is a handler's write; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { show: false, title: "a" },
    { show: true, title: "b" },
    call,
    { show: true, title: "c" },
    call,
  ],
};
