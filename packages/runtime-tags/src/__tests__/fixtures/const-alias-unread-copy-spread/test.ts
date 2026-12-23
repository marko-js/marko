import type { TestConfig } from "../../main.test";

const birthday = (document: Document) => {
  document.querySelector("button")!.click();
};

// Nothing reads the copies by name: a spread onto a known tag reads what they copy.
export const config: TestConfig = {
  steps: [
    {
      name: "Ann",
      age: 30,
      pet: { name: "Rex", age: 0, color: "brown" },
      friends: [
        { name: "Bob", age: 40 },
        { name: "Cat", age: 50 },
      ],
    },
    birthday,
    birthday,
  ],
};
