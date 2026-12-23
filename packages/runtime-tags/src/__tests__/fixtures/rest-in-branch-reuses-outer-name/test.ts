import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const getHref = (link: Element) => link.getAttribute("href");
const shows = (expected: string[]) => (document: Document) =>
  assert.deepEqual(
    Array.from(document.querySelectorAll("a"), getHref),
    expected,
  );
const toggle = (document: Document) =>
  document.querySelector("button")!.click();

export const config: TestConfig = {
  steps: [
    { home: { href: "/" }, pages: [{ label: "About", href: "/about" }] },
    shows(["/about", "/"]),
    toggle,
    shows(["/"]),
    toggle,
    shows(["/about", "/"]),
  ],
};
