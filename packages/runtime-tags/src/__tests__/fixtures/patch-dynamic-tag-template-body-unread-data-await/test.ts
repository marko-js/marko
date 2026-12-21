import type { TestConfig } from "../../main.test";
import { resolveAfter } from "../../utils/resolve";

const page = (title: string) => ({
  wide: true,
  later: resolveAfter(title),
  posts: [1, 2].map((id) => ({
    id,
    title: `${title} ${id}`,
    notes: `SECRET_${title}${id}`,
  })),
});

// A pending `<await>` beside the tag keeps none of its body either.
export const config: TestConfig = {
  patches: true,
  steps: () => [page("a"), page("b")],
};
