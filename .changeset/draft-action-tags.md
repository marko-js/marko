---
"@marko/runtime-tags": minor
---

Add `<draft>` and `<action>` for optimistic updates. A draft follows its source until edited. An action can change it immediately, restore the previous edit if the request fails, and leave newer edits intact. Use `<action/[save, pending]>` to show that a save is in progress while its request and render finish.
