import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: "1", pick: true },
    wait,
    { x: "2", pick: true },
    wait,
    { x: "3", pick: true },
    wait,
    { x: "4", pick: false },
    wait,
  ],
};
