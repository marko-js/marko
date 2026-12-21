import type { TestConfig } from "../../main.test";

const pending = new Promise<string>(() => {});

const page = (name: string, items: Promise<string>) => ({
  wide: false,
  user: { name },
  items,
});

// A patch leaves the page its state, so it never waits for the new starting value.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  skip_documents: true,
  steps: [page("a", Promise.resolve("a")), page("b", pending)],
};
