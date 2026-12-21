---
"@marko/runtime-tags": patch
---

Hydrate a Class component rendered in the content of a static Tags child when nothing else on the page resumes. Its inline script threw `M is not defined` before registering the component.
