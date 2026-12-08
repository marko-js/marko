---
type: bug
impact: low
effort: med
site: packages/runtime-tags/src/translator/util/module-registrations.ts › addBindingExprs, resolveReason
---

# Register a function a call hands back by its own name

A function a template only calls for its result is not registered for that call, at either scope: `addBindingExprs` skips every reference that calls a module-scope function, and for a function that is its own expression in the template `getReasonForFunction` ends the readers walk at a read that only calls it (`FN_READERS_STEP`). Its call can still hand the function on by its own name, which is no read of a binding: `static function again() { return again }` called for a row (`<for|f| of=[again()]>`), or `<const/get=function again() { return input.title ? again : null }/>` called the same way (`of=[get()]`), puts the function into the row, and a handler that calls `f` has the server write it unregistered. At module scope the reference in its own body adds nothing either, since it leads back to the declaration `getStaticDeclExprs` is already walking. At both scopes, count a call as a reference where the function's body reads its own name.

Check: a fixture with `static function again() { return again }` and `<for|f| of=[again()]><button onClick() { f() }/></for>` fails debug ssr with `Unable to serialize "f"`, and the optimized page's handler finds no function in `f`. The template form, with `<const/get=function again() { return input.title ? again : null }/>` and a handler showing `typeof f === "function" && f() === f ? "v:a" : "lost"`, fails debug ssr with `Unable to serialize "f"` and shows `lost` in optimize ssr.
