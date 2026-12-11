import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// As `…-own-value-closure`, the body reading a `$global` key no patch serializes, which client
// code reads as main's does: the body is created with its scope.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), $global: { flag: "f" } },
    wait,
    navigate(slowCopy),
    wait,
  ],
};

function slowCopy() {
  return {
    show: true,
    promise: resolveAfter("SECRET_server"),
    $global: { flag: "g" },
  };
}
