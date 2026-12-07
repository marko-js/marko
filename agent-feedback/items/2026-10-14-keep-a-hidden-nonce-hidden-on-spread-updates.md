---
type: bug
impact: low
effort: low
site: packages/runtime-tags/src/dom/dom.ts › setAttribute
---

# Keep a connected element's hidden nonce hidden when a spread updates it

A browser hides a connected element's `nonce` attribute under a header CSP (`getAttribute("nonce")` returns `""`) so CSS selectors cannot read it. A client update of a `<script>` or `<style>` spread passes `{ nonce: $global.cspNonce, ...attrs }` to `_attrs`, whose `setAttribute` compares against `getAttribute` and so always writes the nonce back, visible again. The first `_attrs` call on an element the client creates does the same, as setup has set the nonce before it connects. Comparing `nonce` against the element's `.nonce` (or leaving it alone when equal) keeps it hidden.

Check: Chromium, header CSP `style-src 'nonce-N'`, a template `<html-style ...input.attrs>p {}</html-style>` with `$global.cspNonce = "N"`; after a client update of `input.attrs`, `document.querySelector("style").getAttribute("nonce")` is `"N"` where before it was `""`. The same read is `"N"`, not `""`, right after a click creates the tag in `<let/show=false/><button onClick() { show = true }/><if=show><html-style ...input.attrs>p {}</html-style></if>`.
