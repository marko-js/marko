import type { TestConfig } from "../../main.test";

const page = (title: string) => ({
  title,
  posts: [1, 2].map((id) => ({
    id,
    title: `${title} ${id}`,
    notes: `SECRET_${title}${id}`,
  })),
});

// An element shows its body at once and keeps none of it: a patch sends what the
// rows show, never the rows.
export const config: TestConfig = {
  patches: true,
  steps: [page("a"), page("b"), page("c")],
};
