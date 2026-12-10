import type { TestConfig } from "../../main.test";

// A style's static parts stay in the template: a patch writes each item as the
// page renders it, `0` included, and removes one the page leaves out.
export const config: TestConfig = {
  patches: true,
  steps: [
    { color: "red", opacity: "0.5", rows: [{ label: "a", width: "10px" }] },
    {
      color: "blue",
      opacity: 0,
      rows: [
        { label: "a", width: undefined },
        { label: "b", width: "50%" },
      ],
    },
    { color: undefined, opacity: false, rows: [{ label: "a", width: "20px" }] },
  ],
};
