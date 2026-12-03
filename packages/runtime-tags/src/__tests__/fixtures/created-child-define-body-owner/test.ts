import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// Input shows a child whose own `<define>` body reads the child's state.
export const config: TestConfig = {
  skip_ssr: true,
  steps: [{ show: false }, { show: true }, click],
};
