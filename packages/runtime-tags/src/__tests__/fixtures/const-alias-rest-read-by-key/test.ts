import type { TestConfig } from "../../main.test";

const promote = (document: Document) => {
  document.querySelector("button")!.click();
};

// The server copies no rest read only by key, whatever else names it or its value.
export const config: TestConfig = {
  steps: [
    {
      user: { id: "a", title: "Author" },
      people: [
        { id: "a", title: "Author", address: { city: "Paris", lang: "fr" } },
        { id: "b", title: "Chef", address: { city: "Rome", lang: "it" } },
      ],
      pet: { id: "c", title: "Cat", lang: "en" },
    },
    promote,
  ],
};
