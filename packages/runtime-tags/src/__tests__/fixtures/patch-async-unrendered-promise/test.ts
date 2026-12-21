import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

const user = (id: string) => ({
  name: "SHOWN_name" + id,
  passwordHash: "SECRET_hash" + id,
});

// A promise in a branch that does not render: the page neither waits for it
// nor writes it, settled or rejected; a rendered one ships what renders.
export const config: TestConfig = {
  patches: true,
  // Nothing renders the first input's card, so nothing handles its rejection.
  unhandled_rejections: {
    "debug ssr": ["Error: SECRET_msg1"],
    "optimize ssr": ["Error: SECRET_msg1"],
    "debug csr": ["Error: SECRET_msg1"],
  },
  steps: () => [
    {
      show: false,
      user: resolveAfter(user("1"), 1),
      card: rejectAfter(
        new Error("SECRET_msg1", { cause: { dsn: "SECRET_dsn1" } }),
        2,
      ),
      tag: "div",
      boxed: resolveAfter(user("1b"), 1),
    },
    navigate(() => ({
      show: true,
      user: resolveAfter(user("2"), 1),
      card: resolveAfter(user("2c"), 2),
      tag: "section",
      boxed: resolveAfter(user("2b"), 1),
    })),
  ],
};
