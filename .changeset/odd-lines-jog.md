---
"@marko/runtime-tags": patch
---

A `<html-style>` the client renders has the page nonce (`$global.cspNonce`) before it enters the document where it sits directly in a `<try>` body, in a `@catch`, or with a spread. Under a `style-src` nonce policy Chromium 151 and Firefox 159 refused the style in those three places. A page with no `@catch` no longer bundles the runtime code that renders one.
