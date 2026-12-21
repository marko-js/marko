import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, {
    cause: { code: "SHOWN_code" + id, dsn: "SECRET_dsn" + id },
  });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// Each navigation supplies just the error members the handler and script read.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [{}, { error: error("1") }, click, { error: error("2") }, click, {}],
};
