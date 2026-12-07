---
type: cleanup
impact: low
effort: med
site: packages/runtime-tags/src/dom/load.ts › loadFailed
---

# Pin or delete `loadFailed`'s resumed counter arm

`loadFailed` zeroes a counter that has `m` (`if (awaitCounter.m) awaitCounter.i = 0`) and no fixture runs that arm. A lazy load counts on a resumed reorder record only when its tag is created on the client under a `<try>` whose reorder is still pending, a state no fixture builds. Build it as a fixture, which also decides whether a zeroed record ever lets its `@placeholder` go (the inline runtime's `c()` reorders only as its count reaches zero), or delete the arm.

Check: add `console.error("m")` inside the `awaitCounter.m` arm and run `pnpm test`: only `sizesGate` hooks fail, so no render log gained the line.
