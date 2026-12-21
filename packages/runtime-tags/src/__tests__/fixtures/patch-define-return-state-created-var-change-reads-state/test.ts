import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};
const set = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".set")!.click();
};

// A created call assigns its tag variable: the `<return>` handler the body's own
// setup installs reads the owner state, and the variable takes what it sets.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    set,
    inc,
    { show: true },
    { show: false },
    { show: true },
    set,
  ],
};
