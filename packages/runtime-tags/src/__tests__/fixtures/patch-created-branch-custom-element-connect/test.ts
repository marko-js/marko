import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const defineProbe = named(function defineProbe(document: Document) {
  const window = document.defaultView!;
  window.customElements.define(
    "x-probe",
    class extends window.HTMLElement {
      connectedCallback() {
        window.console.log(
          `connected, data-label=${this.getAttribute("data-label")} data-n=${this.getAttribute("data-n")}`,
        );
      }
    },
  );
});

// A custom element a patch creates in a branch connects with its attributes filled:
// one from input, one from a `<let>` in the branch.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    defineProbe,
    { show: true, label: "b" },
    { show: true, label: "c" },
    { show: false, label: "c" },
    { show: true, label: "d" },
  ],
};
