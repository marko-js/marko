---
"@marko/runtime-tags": minor
---

Add the `<draft>` and `<action>` tags. `<draft/title=input.title>` shows its `value=` as a `<const>` does until its variable is assigned, and then keeps the assignment as a `<let>` does; a form reset returns it to its value. `<action/save(ev) { … }>` makes each call an act: a draft the act changes holds that change until the act ends (its submit or link's page arrives, or the promise it returns settles), then shows its value again, or what it showed before when the act got no answer. `save.pending` is true while an act is open, and an act's render inside a submit or link click waits for the frame, after the browser read the form.
