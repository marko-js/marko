---
"@marko/runtime-tags": patch
---

Report an error when code only the browser or only the server runs reads the other side's `client` or `server` binding, which is always `undefined` there.
