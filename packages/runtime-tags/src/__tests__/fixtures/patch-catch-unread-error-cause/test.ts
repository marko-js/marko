import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

class DbSocket {
  fd = () => 1;
}

// An unread caught error with an unserializable `cause` never reaches the patch.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({
      promise: Promise.reject(new Error("boom", { cause: new DbSocket() })),
    })),
  ],
};
