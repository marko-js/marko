import type { TestConfig } from "../../main.test";
import { flush, flushRAF, named, wait } from "../../utils/resolve";

export const config: TestConfig = {
  steps: [
    {},
    named(trackLoadFailure),
    flushRAF,
    flush,
    wait,
    click,
    named(assertStreamedEffect),
  ],
  skip_csr: true,
  delay_load: ["fail"],
};

function trackLoadFailure(document: Document) {
  document.defaultView!.addEventListener(
    "error",
    (event) => {
      if (event.error.message === "load failed") {
        event.preventDefault();
        event.stopImmediatePropagation();
        document.body.dataset.failed = "yes";
      }
    },
    true,
  );
}

function click(document: Document) {
  document.querySelector("button")!.click();
}

function assertStreamedEffect(document: Document) {
  if (
    !document.body.dataset.failed ||
    document.querySelector("button")?.textContent !== "ok 1"
  )
    throw new Error("The uncaught load discarded the streamed effect");
}
