---
"@marko/compiler": patch
---

Set `file.opts.sourceFileName` for a tag's transformer again. Without it, templates using `<context>` from `@marko-tags/context` failed to compile.
