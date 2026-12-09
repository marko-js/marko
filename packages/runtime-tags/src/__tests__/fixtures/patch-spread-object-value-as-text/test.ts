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

// A spread writes each value as the text the page renders.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { attrs: { title: new Label("a"), style: { color: new Label("a") } } },
    { attrs: { title: new Label("b"), style: { color: new Label("b") } } },
  ],
};
