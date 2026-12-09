import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, {
    cause: { code: "SHOWN_code" + id, dsn: "SECRET_dsn" + id },
  });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A `@catch` whose handler and script read members of its error: the creating patch ships
// those members alone, as a document writes them; later patches, throwing or not, keep it.
export const config: TestConfig = {
  patches: true,
  steps: [{}, { error: error("1") }, click, { error: error("2") }, click, {}],
};
