import type { TestConfig } from "../../main.test";

const click = (d: Document) => {
  for (const button of d.querySelectorAll("button")) button.click();
};

// A scope a patch creates takes no seed for the pattern a `<define>` body's rest takes
// apart, which the server declares no name for: the rest, read whole, takes its own.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    click,
    { show: true, label: "c" },
  ],
};
