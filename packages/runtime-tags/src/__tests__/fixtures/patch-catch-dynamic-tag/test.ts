import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, { cause: { dsn: "SECRET_dsn" + id } });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A dynamic tag a `@catch` renders reads its error, the page's state and a param: the first
// error stays through later patches, throwing or not, as they switch the tag; the rest updates.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { large: true, label: "a" },
    { large: true, error: error("1"), label: "b" },
    { large: false, error: error("2"), label: "c" },
    click,
    { large: true, error: error("3"), label: "e" },
    { large: false, label: "d" },
  ],
};
