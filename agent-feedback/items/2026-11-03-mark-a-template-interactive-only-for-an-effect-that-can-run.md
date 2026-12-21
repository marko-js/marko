---
type: perf
impact: med
effort: med
site: packages/runtime-tags/src/translator/util/module-registrations.ts › finalizeRegistrations
---

# Mark a template interactive only for an effect that can run

A static function passed to a dynamic tag only inside a dropped define can still get a registry entry and pull the resume runtime into an inert page. Check whether the function's uses survive pruning when resolving their registration reasons. A related case occurs when a wrapper reads its content into an unused binding. The DOM visitor calls `writeSignals` before checking `isSectionRendererElided`, keeping a script for a button the server never emits. Preserve getters hoisted into a live ancestor.

Check: compile each template for optimized DOM and hydrate. Both entries import `init`. The first module registers `foo` on `_resumed`, and the second calls `_script`.

```marko
static function foo() { return 1; }
<define/Unused><${input.tag} fn=foo/></define>
<div>static</div>
```

```marko
<define/Wrap|input|><const/unused=input.content/></define>
<Wrap><button onClick() { console.log(1) }/></Wrap>
```
