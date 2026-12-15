import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const page = (theme: string) => ({
  label: "K",
  $global: { theme, serializedGlobals: ["theme"] },
});
const click = (selector: string) => (document: Document) =>
  document.querySelector<HTMLButtonElement>(selector)!.click();

// The patch binds read while its await is pending. The global signal runs
// when the await settles and must see the same function as the patch.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a"),
    click(".open"),
    wait,
    page("b"),
    wait,
    click(".settle"),
    wait,
    page("c"),
    wait,
    click(".open"),
    wait,
    page("d"),
    wait,
    page("e"),
    wait,
    click(".settle"),
    wait,
  ],
};
