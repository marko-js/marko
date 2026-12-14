import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// An uncontrolled `<let>` a patch creates takes the server's initial value; once live,
// it keeps the client's state across a patch changing that input.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: 0 },
    { show: true, start: 5 },
    click,
    { show: true, start: 9 },
  ],
};
