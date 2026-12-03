import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const toggle = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".toggle")!.click();

export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { label: "b" }, wait, toggle, { label: "c" }, wait],
};
