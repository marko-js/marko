---
"@marko/runtime-tags": patch
---

In optimized builds, a dynamic tag that switches between a native tag and a template whose generated id is spelled like the tag's name (`<${input.href ? "a" : Button}>` where `Button`'s id is `a`) now updates: switching to the native tag threw, and switching from the native tag to the template kept the native tag. In development, a native tag name the browser parses with other casing (`DIV`, or `foreignobject` inside `<svg>`) now reports an error when the tag updates after the page resumes, since it would be created again.
