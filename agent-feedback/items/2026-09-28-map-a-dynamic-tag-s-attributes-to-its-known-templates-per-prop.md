---
type: perf
impact: med
effort: high
site: packages/runtime-tags/src/translator/visitors/tag/dynamic-tag.ts › analyze
---

# Map a dynamic tag's attributes to its known templates per prop, as a known tag does

A dynamic tag whose name resolves only to known templates (`tagNameTemplates`) maps them through `{ value: tagExtra }`, the one expression every attribute is merged into, where a known tag maps each prop to its own attribute through `KnownExprs`. So an attribute no candidate reads is still evaluated, passed in the input object and subscribed to, and each candidate's reads and serialize reasons land on the whole tag. Nor can an attribute every candidate only invokes be marked `invokeOnly`, as `analyzeAttrs` marks a known tag's, since only an expression of its own carries that: reads inside a function passed there subscribe the tag, which reruns and rebuilds its input when they change. Building per-attribute `KnownExprs` for such a tag and taking the union of each candidate's params tree over them would prune unread attributes, narrow reasons and make those reads lazy, as the known tag path does; beyond that, the tag could call each candidate's known-tag signals instead of building an input object.

Check: with `A` and `B` both rendering only `${input.title}`, compile `<${x ? A : B} title="hi" unused=count/>` (`pnpm run compile -- -o dom -d <file>`): it passes `unused: $scope.d` and re-renders from an `_or` on `count`, while `<A title="hi" unused=count/>` omits `unused` and never updates for `count`. With `tags/child.marko` as `<button onClick() { input.onPress() }>press</button>`, `<let/count=0/>` and a button that increments it, `<${input.show && Child} onPress() { console.log(count) }/>` emits an `_or` over `count` that reruns the tag, where `<child onPress() { console.log(count) }/>` applies the handler once in setup.
