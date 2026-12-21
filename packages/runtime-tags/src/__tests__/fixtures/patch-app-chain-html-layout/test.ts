import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The patch app shape with Marko Run's root layout, which renders `<html>`: the
// layout is the page's document root, so no patch creates it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  skip_csr: true,
  steps: [
    { page: 0 },
    wait,
    click("header button"),
    { page: 1 },
    wait,
    click(".b"),
    { page: 0 },
    wait,
    click(".a"),
  ],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
