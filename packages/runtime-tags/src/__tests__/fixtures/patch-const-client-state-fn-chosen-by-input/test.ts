import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<script>` reads a `<const>` function that reads client state, chosen by `input.mode`: main
// makes it anew when `mode` or `n` changes, and so does a patched page; a patch changing only `x`
// leaves it.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { mode: "a", x: 0 },
    { mode: "b", x: 0 },
    click,
    { mode: "b", x: 1 },
    { mode: "a", x: 1 },
    click,
    { mode: "a", x: 2 },
  ],
};
