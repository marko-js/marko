import type { TestConfig } from "../../main.test";

function move(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  steps: [
    {
      item: {
        toString() {
          return "server";
        },
      },
    },
    move,
    move,
  ],
};
