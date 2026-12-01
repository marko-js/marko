---
"@marko/runtime-tags": patch
---

On the server, a rest read only through keys it keeps is no longer copied; its pattern takes those keys, as the browser already reads them. A member such a rest would not have copied (inherited, or not enumerable) now renders on the server as it does in the browser.
