import type { TestConfig } from "../../main.test";

const reverse = (document: Document) =>
  document.querySelector("button")!.click();

export const config: TestConfig = {
  steps: [
    {
      users: [
        { id: "a", name: "Ann", title: "Author" },
        { id: "b", name: "Bob", title: "Baker" },
      ],
      place: { id: "c", address: { city: "Rome", lang: "it" } },
      pet: { id: "d", title: "Dog" },
      codes: [["a", "b", "c", "d", "e"]],
      names: ["Ann", "Bob", "Cat", "Dan"],
    },
    reverse,
  ],
};
