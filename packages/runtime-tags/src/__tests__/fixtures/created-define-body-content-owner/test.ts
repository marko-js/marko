import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  for (const button of container.querySelectorAll("button")) button.click();
};

// Input shows a branch that calls the page's `<define>` with content reading
// the branch's state; the body also reads the page's state.
export const config: TestConfig = {
  skip_ssr: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    click,
    { show: true, label: "c" },
  ],
};
