---
"@marko/runtime-tags": patch
---

A function attribute no longer registers the getters of elements it takes as values, hoisted ones included, in more of the cases where no template that receives it calls it while rendering. On a dynamic tag whose name may only be imported Tags API templates or a falsy value (such as `input.show && Child`): when each template only calls the function from a handler, passes it on to a known child that only calls it, or spreads its input on an element. On a known tag or a `<define>`: when the child or body reads its input whole only in those ways. The server declares no getter for them and the client's is not kept for resume.
