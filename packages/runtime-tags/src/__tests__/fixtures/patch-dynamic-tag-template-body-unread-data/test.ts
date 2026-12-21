import type { TestConfig } from "../../main.test";

const page = (name: string, wide: boolean) => ({
  wide,
  user: { name, email: `SECRET_${name}` },
});

// The template shows its body at once and keeps none of it, so a patch never sends
// what the body reads.
export const config: TestConfig = {
  patches: true,
  steps: [page("a", true), page("b", true), page("c", false)],
};
