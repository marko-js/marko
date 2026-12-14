import type { TestConfig } from "../../main.test";

const error = (id: string) =>
  new Error("SHOWN_message" + id, { cause: { dsn: "SECRET_dsn" + id } });

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A child a `@catch` renders reads its error, the page's state and a param: the first error stays
// through later patches (throwing again, or rendering the body), before and after a click.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: [
    { label: "a" },
    { error: error("1"), label: "b" },
    { error: error("2"), label: "c" },
    click,
    { error: error("3"), label: "e" },
    { label: "d" },
  ],
};
