import type { TestConfig } from "../../main.test";

// A value with its own text, as an app's model may carry.
class Label {
  v: string;
  constructor(v: string) {
    this.v = v;
  }
  toString() {
    return "label-" + this.v;
  }
}

// A checked value and its input's value write as the text the page renders.
export const config: TestConfig = {
  patches: true,
  compare_defaults: true,
  steps: () => [
    { checked: [new Label("a")], v: new Label("a") },
    { checked: [new Label("a")], v: new Label("b") },
  ],
};
