import type { TestConfig } from "../../main.test";
const call = (d: Document) =>
  d.querySelector<HTMLButtonElement>(".call")!.click();
// The handler reaches the content owner through a child whose state happens
// to be named indexOf, even in debug where that name is a scope key.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, call, { title: "c" }, call],
};
