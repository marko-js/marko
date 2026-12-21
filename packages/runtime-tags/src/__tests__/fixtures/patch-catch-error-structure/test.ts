import type { TestConfig } from "../../main.test";

const error = (message: string, status: number, items: string[]) =>
  Object.assign(new Error(message, { cause: { dsn: "SECRET_dsn" } }), {
    status,
    items,
  });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// Each new catch mounts the branch selected by its error.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    {},
    { error: error("SHOWN_a", 404, ["SHOWN_x", "SHOWN_y"]) },
    click,
    { error: error("SHOWN_b", 500, ["SHOWN_z"]) },
    {},
  ],
};
