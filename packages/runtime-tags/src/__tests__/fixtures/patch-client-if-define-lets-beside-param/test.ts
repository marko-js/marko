import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  document.querySelector<HTMLButtonElement>(selector)!.click();
};

// A `<define>` body in an `<if>` client state toggles, joining its param with two `<let>`s:
// its render's guard reads the param's own group, which only its intersection lays out.
export const config: TestConfig = {
  patches: true,
  steps: [
    { o: "o", a: "A" },
    { o: "o", a: "B" },
    click(".flip"),
    { o: "p", a: "C" },
    click(".toggle"),
    click(".toggle"),
    { o: "q", a: "D" },
    click(".flip"),
  ],
};
