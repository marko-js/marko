import type { TestConfig } from "../../main.test";
import { connectedWithText, watchText } from "../../utils/watch-document";

// A known child's input in loop rows a patch creates is written before the row connects;
// a kept row moves with its text, and a removed one goes.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [] },
    watchText,
    { items: [{ id: "a", text: "A" }] },
    connectedWithText("p", "A"),
    watchText,
    {
      items: [
        { id: "b", text: "B" },
        { id: "a", text: "A" },
      ],
    },
    connectedWithText("p", "B"),
    watchText,
    {
      items: [
        { id: "a", text: "A" },
        { id: "c", text: "C" },
      ],
    },
    connectedWithText("p:nth-of-type(2)", "C"),
  ],
};
