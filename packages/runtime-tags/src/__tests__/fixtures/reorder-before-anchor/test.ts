import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

export const config: TestConfig = {
  steps: [
    {},
    flush,
    named(captureCounters),
    flush,
    wait,
    named(assertCountersReleased),
    click,
  ],
  skip_csr: true,
};

function captureCounters(document: Document) {
  const window = document.defaultView as any;
  window.counters = window.M._.p;
}

function assertCountersReleased(document: Document) {
  const counters = (document.defaultView as any).counters;
  for (const id in counters) {
    if (counters[id].i) throw new Error("Counter completed twice");
    if (counters[id].c) throw new Error("Completed counter kept the markers");
  }
}

function click(document: Document) {
  document.querySelector("button")!.click();
}
