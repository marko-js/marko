import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  document.querySelector<HTMLButtonElement>(selector)!.click();
};

// `patch-client-if-define-lets-beside-param`'s `<define>`, reached through one forwarding its
// params: the forwarding call must map the group its render's guard reads.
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
