import type { TestConfig } from "../../main.test";

const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();

export const config: TestConfig = {
  steps: [{ title: "a" }, call],
};
