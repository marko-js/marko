import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return async (document: Document) => {
    document.querySelector<HTMLElement>(selector)!.click();
    await new Promise(document.defaultView!.requestAnimationFrame);
  };
}

function pageshow(persisted: boolean) {
  return (document: Document) => {
    const window = document.defaultView!;
    window.dispatchEvent(
      new window.PageTransitionEvent("pageshow", { persisted }),
    );
  };
}

// A click or submit that navigates holds its act until the page unloads; only
// a page restored from the back/forward cache ends it.
export const config: TestConfig = {
  steps: [{}, click("a"), click("button"), pageshow(false), pageshow(true)],
};
