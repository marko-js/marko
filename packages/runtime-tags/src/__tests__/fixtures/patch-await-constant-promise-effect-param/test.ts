import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A body of a constant promise, which no call leaves to the client: its effects re-run as
// a param changes by its own entries, which its `<await>` never writes for it.
export const config: TestConfig = {
  patches: true,
  steps: () => [{ label: "a" }, wait, { label: "b" }, wait],
};
