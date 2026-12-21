import type { TestConfig } from "../../main.test";

const page = (theme: string, other: number) => ({
  k: "k",
  $global: { theme, other, serializedGlobals: ["theme", "other"] },
});
const click = (d: Document) => d.querySelector("button")!.click();

// A patch binds the function before the global signal runs. The next patch
// with the same theme should leave the function and both scripts alone.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a", 1),
    page("b", 1),
    page("b", 2),
    click,
    click,
    page("c", 2),
    page("c", 3),
    click,
  ],
};
