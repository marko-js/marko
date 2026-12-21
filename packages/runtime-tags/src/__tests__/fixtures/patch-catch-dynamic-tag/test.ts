import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, { cause: { dsn: "SECRET_dsn" + id } });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A dynamic tag in the new catch reads the current error, outer state and parameter.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { large: true, label: "a" },
    { large: true, error: error("1"), label: "b" },
    { large: false, error: error("2"), label: "c" },
    click,
    { large: true, error: error("3"), label: "e" },
    { large: false, label: "d" },
  ],
};
