---
"marko": patch
---

Fix Marko 5 components being destroyed while still rendered: drop a keyed fragment's key when the element containing it is removed, and keep a component that a morph detaches and then reuses.
