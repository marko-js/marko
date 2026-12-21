import type { TestConfig } from "../../main.test";

const page = (name: string, wide: boolean, href?: string) => ({
  wide,
  href,
  user: { name, email: `SECRET_${name}` },
});

// The template's input decides where its content shows, and a patch renders that: it
// never sends what the content reads.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a", true),
    page("b", true),
    page("c", true, "/c"),
    page("d", false),
  ],
};
