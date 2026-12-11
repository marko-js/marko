import type { TestConfig } from "../../main.test";

function clickBubble(document: Document) {
  document.getElementById("inner-bubble")!.click();
}

function clickStop(document: Document) {
  document.getElementById("inner-stop")!.click();
}

function updateNative(document: Document) {
  document.getElementById("update-native")!.click();
}

function toggleNative(document: Document) {
  document.getElementById("toggle-native")!.click();
}

function togglePortal(document: Document) {
  document.getElementById("toggle-portal")!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    clickBubble,
    updateNative,
    clickBubble,
    toggleNative,
    clickBubble,
    toggleNative,
    clickStop,
    togglePortal,
    clickBubble,
    togglePortal,
    clickBubble,
  ],
};
