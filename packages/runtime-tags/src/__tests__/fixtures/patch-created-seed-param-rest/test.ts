import type { TestConfig } from "../../main.test";

const row = (d: Document) => d.querySelector<HTMLElement>(".row")!.click();
const pick = (d: Document) => d.querySelector<HTMLElement>(".pick")!.click();

// A scope a patch creates is seeded with a param read through its pattern's rest, by its
// key; a pattern a rest is all of takes none for a part read through it, which a fill sets.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false, label: "a" }, { show: true, label: "b" }, row, pick],
};
