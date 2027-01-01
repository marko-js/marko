---
marko: patch
---

Fix a render that fails more than once (for example two rejected `<await>` tags) throwing an uncaught error when it is read with a callback, `for await`, `toReadable`, or `stream` in a worker.
