import type { TestConfig } from "../../main.test";

// A `@catch` in a client-state `<if>` for a rejected promise.
const fail = (message: string) => {
  const err = new Error(message, { cause: new Error("cause") });
  (err as any).extra = "extra";
  return Promise.reject(err);
};
export const config: TestConfig = {
  equivalent: false,
  steps: () => [{ title: "a", p: fail("boom one") }],
};
