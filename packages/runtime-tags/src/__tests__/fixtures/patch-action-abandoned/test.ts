import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("a")!.click();
}

// A navigation stopped with none after it ends the act it claimed with no
// answer, which undoes its change.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { msg: "hello", wait: Promise.resolve("a") },
    navigate(
      () => ({ msg: "hello", wait: resolveAfter("b", 2) }),
      () => "abandon",
      click,
    ),
  ],
};
