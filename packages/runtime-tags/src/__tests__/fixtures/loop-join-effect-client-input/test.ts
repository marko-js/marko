import type { TestConfig } from "../../main.test";
const click = (d: Document) =>
  d.querySelector<HTMLElement>("button.n")!.click();
// Two `<child>` tags loop over input, one also reading input and one state:
// each row's script runs once per change of what it reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: "a", items: ["p"] },
    { x: "c", items: ["r", "q", "s"] },
    click,
    { x: "e", items: ["u", "q", "s", "t"] },
  ],
};
