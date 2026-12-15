import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (selector: string) => (document: Document) =>
  document.querySelector<HTMLButtonElement>(selector)!.click();

export const config: TestConfig = {
  steps() {
    let toggles = 0;
    const expectToggles = (count: number) =>
      named(function checkToggles() {
        assert.equal(toggles, count);
        toggles = 0;
      });

    return [
      {},
      named(function countToggles(document: Document) {
        const { prototype } = document.defaultView!.DOMTokenList;
        const { toggle } = prototype;
        prototype.toggle = function (token, force) {
          toggles++;
          return toggle.call(this, token, force);
        };
      }),
      // The selector runs before the queued loop restores the omitted key 1.
      click(".select"),
      expectToggles(1),
      named(function reselect(document: Document) {
        // Both writes settle in the same batch, leaving the original key.
        const select = document.querySelector<HTMLButtonElement>(".select")!;
        select.click();
        select.click();
      }),
      expectToggles(0),
      click(".select"),
      expectToggles(1),
      click(".clear"),
      click(".fill"),
      expectToggles(0),
      click(".select"),
      expectToggles(1),
      click(".clear"),
      click(".fill"),
      expectToggles(1),
      click(".prepend"),
      expectToggles(2),
    ];
  },
};
