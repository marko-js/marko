import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

function page(name: string, wide: boolean) {
  const user = () => ({ name, email: "SECRET_" + name });
  return {
    wide,
    user: user(),
    owner: user(),
    editor: user(),
    author: user(),
  };
}

// The page sends each name its handler reads, and no other part of a user.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a", false),
    click,
    page("b", false),
    click,
    page("c", true),
    click,
    page("d", true),
    click,
  ],
};
