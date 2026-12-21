import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A value a created `<let>` derives, which plain writes as it joins another created `<let>`,
// joined with the first `<let>`'s alias: the created scope's setup computes that join.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true, o: "o" },
    { show: true, start: true, o: "o" },
    click,
    { show: true, start: false, o: "p" },
    { show: false, start: false, o: "p" },
    { show: true, start: true, o: "q" },
    click,
  ],
};
