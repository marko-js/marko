---
"@marko/runtime-tags": minor
---

Add the `<shared>` tag, whose content renders once per render: every caller shares its state and gets its `<return>` as the tag variable, an optional `key=` partitions it, and its markup renders once at the start of `<body>`.
