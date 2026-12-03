/**
 * Whether a dispatched event navigates this document natively: a submit, or a
 * primary click without modifier keys on `a[href]`, that nothing prevented,
 * aimed at this browsing context, to an http(s) URL that is no fragment of this
 * page, and neither a download nor a `dialog` form.
 */
export function navigates(ev: Event) {
  const { button, metaKey, ctrlKey, shiftKey, altKey, submitter } =
    ev as MouseEvent & SubmitEvent;
  const form = ev.type == "submit" && (ev.target as HTMLFormElement);
  const source =
    form ||
    (ev.type == "click" &&
      !(button || metaKey || ctrlKey || shiftKey || altKey) &&
      (ev.target as Element).closest?.("a[href]"));
  if (!source || ev.defaultPrevented || source.hasAttribute("download")) {
    return false;
  }
  // A submitter's `form*` attribute overrides its form's; a click has no submitter.
  const attr = (name: string) =>
    submitter?.getAttribute("form" + name) ?? source.getAttribute(name);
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
