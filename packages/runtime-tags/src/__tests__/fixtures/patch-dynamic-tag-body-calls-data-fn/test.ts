import type { TestConfig } from "../../main.test";

const page = (name: string) => ({
  on: true,
  href: `/${name}`,
  user: { name: () => name },
});

// Only the server calls the function, which no patch could send.
export const config: TestConfig = {
  patches: true,
  steps: [page("a"), page("b"), page("c")],
};
