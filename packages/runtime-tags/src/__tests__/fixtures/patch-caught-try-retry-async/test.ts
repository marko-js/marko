import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// Another rejection replaces the catch. Recreating the try restores its body.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: true, value: Promise.reject(new Error("down")) },
    navigate(() => ({ show: true, value: Promise.reject(new Error("down")) })),
    {},
    { show: true, value: Promise.resolve("ready") },
  ],
};
