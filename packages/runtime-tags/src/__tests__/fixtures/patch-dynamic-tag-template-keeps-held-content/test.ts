import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

const page = (count: number) => ({
  listed: `list ${count}`,
  mapped: `map ${count}`,
  key: `key ${count}`,
  unique: `set ${count}`,
  bare: `bare ${count}`,
  got: `get ${count}`,
  first: `first ${count}`,
  second: `second ${count}`,
});

// The patch sends none of the content again, so what each reads is found in what holds it.
export const config: TestConfig = {
  patches: true,
  steps: [page(1), page(2), click, page(3)],
};
