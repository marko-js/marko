---
"@marko/runtime-tags": patch
---

Make a camelCased key in a native tag's `style=` object (`{ backgroundColor: c }`) a compile error suggesting the CSS property name (`"background-color"`), since keys are written as-is and render invalid CSS.
