import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")!.click();
}

function* yields(value: string) {
  yield value;
}

function page(name: string) {
  const same = yields("same " + name);
  return {
    wide: false,
    user: { name, email: "SECRET_" + name },
    once: yields("once " + name),
    same: { [Symbol.iterator]: () => same },
    own: Object.assign(
      Object.create({
        get inherited() {
          throw new Error("The page never sends what a value inherits.");
        },
      }),
      { name },
    ),
  };
}

const next = (name: string) => navigate(() => page(name));

// A search for the body leaves the values client code keeps as they were, and the body unsent.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [page("a"), next("b"), click, next("c"), click],
};
