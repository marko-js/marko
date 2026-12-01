---
"@marko/runtime-tags": patch
---

A rest leaves out the change handler of a property picked beside it whenever the template assigns that property, through any name and even where the assignment is never used. `rest.valueChange` is then `undefined` and spreading the rest leaves it out, on the server and in the browser alike; before, the two could disagree and the result depended on whether the assignment was used.
