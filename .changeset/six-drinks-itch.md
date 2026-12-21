---
"marko": patch
"@marko/runtime-tags": patch
---

Load the compat runtime and handler modules in a page's browser entry only when something on the page hydrates. A static Class page that passes content or attributes to a static Tags child no longer loads either runtime. Skip the inline resume script for a handler the child provably ignores.

Keep interactive Tags descendants reachable through static Class wrappers, including cycles and intermediate Tags templates.
