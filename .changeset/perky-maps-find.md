---
"@marko/runtime-tags": patch
---

Release completed SSR resume callbacks so removed branches and their DOM nodes can be collected. Keep streamed content interactive when a lazy import finishes last or a pending branch is removed. The compiler and development builds now report runtime and render IDs that conflict with Object.prototype properties.

When an embed loads first, the page waits for its own entry so nested lazy content becomes interactive. Class pages and hydrate builds without `linkAssets` now use page initialization and keep their scopes when content is detached.
