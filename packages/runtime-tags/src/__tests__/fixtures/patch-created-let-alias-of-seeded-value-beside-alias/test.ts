import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// An alias of a value a created `<let>` derives, seeded as a child reads another alias of it,
// joined with the `<let>`'s alias: the created scope's setup computes that join.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true },
    { show: true, start: true },
    click,
    { show: true, start: false },
    { show: false, start: false },
    { show: true, start: true },
    click,
  ],
};
