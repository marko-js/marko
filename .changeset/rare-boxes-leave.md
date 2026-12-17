---
"marko": patch
---

Release tags resume state when a class page finishes streaming, including a final flush with only static HTML. Tags in separate client-reordered awaits now resume through the page stream even when the first tags content is inside an await.

Report an unhandled rejection from a client-reordered await once, while preserving the error for callers that await the finished render.
