import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

// Appends a node carrying a Marko-prefixed EmptyText comment to `<body>` past
// the still-open `<main>`. The next flush streams inside `<main>`, so a walker
// that walks past `document.currentScript` visits the foreign node and inserts
// a Text node before its comment.
function appendForeignNode(document: Document) {
  const renders = (document.defaultView as any).M;
  const prefix = renders[Object.keys(renders)[0]].i;
  const div = document.createElement("div");
  div.id = "foreign";
  div.appendChild(document.createComment(prefix + "%999 a"));
  document.body.appendChild(div);
}

const assertForeignUntouched = named(function assertForeignUntouched(
  document: Document,
) {
  const renders = (document.defaultView as any).M;
  const render = renders[Object.keys(renders)[0]];
  const foreign = document.getElementById("foreign")!;
  if (
    foreign.childNodes.length !== 1 ||
    render.v.includes(foreign.firstChild)
  ) {
    throw new Error("Walker visited a node appended past currentScript");
  }
});

function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    appendForeignNode,
    flush,
    assertForeignUntouched,
    flush,
    wait,
    click,
  ],
};
