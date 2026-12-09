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

// A native tag's input writes each value as the text the page renders.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { tag: "p", v: new Label("a") },
    { tag: "p", v: new Label("b") },
  ],
};
