import type { TestConfig } from "../../main.test";

// A `<let>` in an `<if>` body reading a `<let>` outside it and a function
// reading itself, rendered by the server and then created by the client.
export const config: TestConfig = {
  steps: [
    { x: "a" },
    click(".log"),
    click(".toggle"),
    click(".toggle"),
    click(".log"),
  ],
};

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(selector)!.click();
}
