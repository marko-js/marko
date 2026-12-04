// Whether a submit, or a plain primary click on `a[href]`, nothing prevented navigates
// this document natively: to an http(s) URL no fragment of it, no download, no `dialog`.
export function navigates(ev: Event) {
  const mouse = ev as MouseEvent & SubmitEvent;
  const form = ev.type == "submit" && (ev.target as HTMLFormElement);
  const source =
    form ||
    (ev.type == "click" &&
      !(
        mouse.button ||
        mouse.metaKey ||
        mouse.ctrlKey ||
        mouse.shiftKey ||
        mouse.altKey
      ) &&
      (ev.target as Element).closest?.("a[href]"));
  if (!source || ev.defaultPrevented || source.hasAttribute("download")) {
    return false;
  }
  // A submitter's `form*` attribute overrides its form's; a click has no submitter.
  const attr = (name: string) =>
    mouse.submitter?.getAttribute("form" + name) ?? source.getAttribute(name);
  const href = (form ? attr("action") : attr("href")) || "";
  const target = attr("target");
  return (
    (!target || target == "_self") &&
    // Relative (so the page's own http(s)), or an absolute http(s) URL.
    /^\s*(https?:|(?![a-z][\w+.-]*:))/i.test(href) &&
    !/^dialog$/i.test(attr("method")!) &&
    // A link to a fragment of this document scrolls instead.
    (form ||
      !href.includes("#") ||
      new URL(href, location.href).href.split("#")[0] !=
        location.href.split("#")[0])
  );
}
