---
"marko": patch
---

Write a page's stylesheets and scripts after its `<!doctype html>` when `<head>` is empty, left out, or still waiting when the page starts streaming. They came first before, which put browsers in quirks mode.
