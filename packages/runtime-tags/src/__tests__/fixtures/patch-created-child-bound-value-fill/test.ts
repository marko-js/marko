import type { TestConfig } from "../../main.test";

// A created child's controlled value takes the parent's bound handler as a bind
// (`PatchKey.Bind`), which applies where neither template links a fill.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, type],
};

function type(document: Document) {
  const area = document.querySelector("textarea")!;
  area.value = "hi";
  area.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
