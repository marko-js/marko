import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

const user = (name: string) => ({
  name,
  email: "SECRET_email",
  address: { city: `${name}ville`, street: "SECRET_street" },
});

// A patch fills a controlled `<let>` with each property client code reads of it.
export const config: TestConfig = {
  patches: true,
  steps: [{ user: user("Ann") }, { user: user("Ben") }, click],
};
