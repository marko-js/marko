import type { TestConfig } from "../../main.test";
const nth =
  (sel: string, i = 0) =>
  (d: Document) =>
    (d.querySelectorAll(sel)[i] as HTMLElement).click();
// Rows of input's items render a class that reads the caller's state, the path.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { items: [{ href: "/a", label: "A" }] },
    {
      items: [
        { href: "/a", label: "A" },
        { href: "/b", label: "B" },
      ],
    },
    nth(".p"),
    {
      items: [
        { href: "/c", label: "C" },
        { href: "/b", label: "B" },
      ],
    },
    nth(".p"),
  ],
};
