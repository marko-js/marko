import type { TestConfig } from "../../main.test";

// A module read beside a style's items is text the template writes as its module
// loads, the server's shells included, which created rows start from.
export const config: TestConfig = {
  patches: true,
  steps: [
    { color: "red", rows: [{ id: 1, label: "a", width: "10px" }] },
    {
      color: undefined,
      rows: [
        { id: 1, label: "a", width: "20px" },
        { id: 2, label: "b", width: "5px" },
      ],
    },
    { color: "blue", rows: [{ id: 2, label: "b", width: undefined }] },
  ],
};
