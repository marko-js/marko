import type { TestConfig } from "../../main.test";

// A child calls the action's function while rendering, which the compiler can't see:
// a debug build throws, on the server and in a client render.
export const config: TestConfig = {
  error_html: true,
  error_dom: true,
  skip_optimize: true,
};
