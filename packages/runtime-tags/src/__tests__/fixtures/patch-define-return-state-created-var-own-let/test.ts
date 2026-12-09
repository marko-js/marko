import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};
const own = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".own")!.click();
};

// A `<define>` body reading its owner returns its own `<let>`: a created call's
// tag variable takes its initial value and follows each client change.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    own,
    inc,
    { show: true },
    { show: false },
    { show: true },
    own,
  ],
};
