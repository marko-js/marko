import type { TestConfig } from "../../main.test";

// A patch that creates a dynamic tag's `<define>` body writes its `<style>`
// declaration from the args.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, color: "red" },
    { show: true, color: "red" },
    { show: true, color: "blue" },
  ],
};
