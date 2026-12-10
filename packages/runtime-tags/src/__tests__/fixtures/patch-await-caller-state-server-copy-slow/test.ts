import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The server's promise settles after the response's first flush, the client's long
// before: the patch awaits it, and the body's server hole ships in a later flush.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { title: "t1", label: "a", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy, betweenFlushes),
    wait,
  ],
};

function slowCopy() {
  return { title: "t2", label: "b", promise: resolveAfter("SECRET_server") };
}

function betweenFlushes() {}
