import type { TestConfig } from "../../main.test";

const page = (title: string, ids: number[], as?: string) => ({
  as,
  title,
  posts: ids.map((id) => ({
    id,
    title: `${title} ${id}`,
    notes: `SECRET_${title}${id}`,
  })),
});

// An element shows the `content` it is given at once and keeps none of it: a patch
// sends what the rows show, never the rows.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a", [1, 2]),
    page("b", [1, 2]),
    page("c", [1]),
    page("d", [1, 2], "main"),
  ],
};
