import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

class DbSocket {
  fd = () => 1;
}

// An unread caught error with an unserializable `cause` never reaches the patch.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({
      promise: Promise.reject(new Error("boom", { cause: new DbSocket() })),
    })),
  ],
};
