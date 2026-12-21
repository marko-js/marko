import type { TestConfig } from "../../main.test";

// Nothing on the page is interactive, so its bundle has none of the content the
// element is given: each patch names it by a shell.
export const config: TestConfig = {
  patches: true,
  steps: [{ href: "/a" }, { href: "/b" }, { href: "/c" }],
};
