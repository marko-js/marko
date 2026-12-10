import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A `@catch` in a client-state `<if>`, which no patch renders: the patch sends
// the rejected promise by its fill, the error as the document sends it, and
// the client keeps the catch it renders.
const fail = (message: string) => {
  const err = new Error(message, { cause: new Error("cause") });
  (err as any).extra = "extra";
  return Promise.reject(err);
};
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { title: "a", p: fail("boom one") },
    navigate(() => ({ title: "b", p: fail("boom two") })),
  ],
};
