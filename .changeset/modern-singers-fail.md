---
"@marko/runtime-tags": patch
---

Stop registering a function a template only calls for its result, and serializing what it reads for that function alone.
A tag variable read before its declaration only from inside its own content no longer makes the `<if>` or `<for>` holding it write its branch scopes on every server render.
