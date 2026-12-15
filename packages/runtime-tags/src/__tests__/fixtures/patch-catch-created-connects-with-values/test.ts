import type { TestConfig } from "../../main.test";
import { connectedWithText, watchText } from "../../utils/watch-document";

// A `@catch` a patch creates enters the document with its patch's values written, as a
// branch a patch creates does: no text of it changes once it is connected.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { message: "a" },
    watchText,
    { fail: true, message: "boom" },
    connectedWithText("b", "boom"),
  ],
};
