import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Input makes the `<try>` throw, and the client renders a `@catch` that renders
// a lazy child through a `<define>` body.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { error: new Error("SHOWN_x"), label: "b" }, wait],
};
