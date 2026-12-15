import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, { cause: { dsn: "SECRET_dsn" + id } });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// The catch passes the current error, outer state and parameter through content to a scriptless child.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { label: "a" },
    { error: error("1"), label: "b" },
    { error: error("2"), label: "c" },
    click,
    { error: error("3"), label: "e" },
    { label: "d" },
  ],
};
