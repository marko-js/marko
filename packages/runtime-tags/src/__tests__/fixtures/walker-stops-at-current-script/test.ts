import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

// The next flush lands inside <main>. Walking past currentScript would
// insert a text node at the fake EmptyText marker after <main>.
function appendForeignNode(document: Document) {
  const render = (document.defaultView as any).M._;
  const prefix = render.i;
  const div = document.createElement("div");
  div.id = "foreign";
  div.appendChild(document.createComment(prefix + "%999 a"));
  document.body.appendChild(div);
}

function assertForeignUntouched(document: Document) {
  const render = (document.defaultView as any).M._;
  if (!render.m) throw new Error("Released resume state before the last chunk");
  const foreign = document.getElementById("foreign")!;
  if (
    foreign.childNodes.length !== 1 ||
    render.v.includes(foreign.firstChild)
  ) {
    throw new Error("Walker visited a node appended past currentScript");
  }
}

function assertStreamReleased(document: Document) {
  const render = (document.defaultView as any).M._;
  if (render.m || render.l || render.x || render.p)
    throw new Error("The last chunk left a resume callback behind");
}

function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    named(appendForeignNode),
    flush,
    named(assertForeignUntouched),
    flush,
    wait,
    named(assertStreamReleased),
    click,
  ],
};
