---
"@marko/runtime-tags": minor
---

Add the `<draft>` tag. `<draft/title=input.title>` shows its `value=` as a `<const>` does until its variable is assigned (typing in a `value:=title` field, a handler), and then keeps the assignment as a `<let>` does.
