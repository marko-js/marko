import type { TestConfig } from "../../main.test";

const select = (n: number) => (document: Document) => {
  document.querySelectorAll("button")[n].click();
};

// The published color-picker example: each selection's handler reads its loop
// param and the input's change handler, inside a `<for>` over server input; a
// patch keeps each row's handler.
// Named colors, since jsdom writes a hex color set by a client render as `rgb()`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { colors: ["navy", "crimson", "tomato"] },
    select(1),
    { colors: ["teal", "steelblue", "gold", "sienna"] },
    select(3),
    { colors: ["black"] },
    select(0),
  ],
};
