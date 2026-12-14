import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};

// A `<define>` under state reads one input joined with a function it is passed and another
// alone: each input's patch reruns only its own read.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", title: "x" },
    { label: "b", title: "y" },
    click,
    click,
    { label: "c", title: "z" },
  ],
};
