import type { TestConfig } from "../../main.test";

// A `@catch` of a throw in the `<if>` client state renders, the document's or the client's,
// leaves the body's entry (a heading's write, a handler's) once data no longer throws, until created anew.
export const config: TestConfig = {
  patches: true,
  // The page keeps the `@catch` where a fresh load renders the body, as a client render does.
  skip_fresh_render: true,
  steps: [
    { show: true, title: "a", data: {} },
    { show: true, title: "b", data: { label: "ok" } },
    { show: false },
    { show: true, title: "c", data: { label: "ok" } },
    { show: true, title: "d", data: {} },
    { show: true, title: "e", data: { label: "ok" } },
  ],
};
