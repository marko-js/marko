import type { TestConfig } from "../../main.test";

function page(count: number) {
  return { $global: { data: { count }, serializedGlobals: ["data"] } };
}

export const config: TestConfig = {
  patches: true,
  steps: [page(1), page(2), page(3)],
};
