---
"@marko/runtime-tags": patch
---

Fix client code that reads or writes the `<html>` element (a dynamic attribute, a spread, an event handler or a tag variable) after a server render resumes. The element's resume comment followed `</html>`, after the page's last script, so the client never found the element; the resume data now tells the client to read it from `document.documentElement`. A `<body>` that client code reads now resumes the same way (`document.body`), so its `</body>` stays at the end of the document after the page's last script, as it already did for a `<body>` the client never reads.
