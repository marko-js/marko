---
type: unclear
impact: low
effort: low
site: packages/runtime-tags/src/__tests__/main.test.ts › TestConfig
---

# Say which tick a `delay_load` chunk lands on

`delay_load`'s comment says an import is delayed "to the next `resolveAfter` tick". That tick is taken when the module finishes linking (`load` in `utils/import-with-context.ts`), which is after a tick a step starts as it clicks, so a fixture that orders a delayed chunk against `resolveAfter(value, id)` or `after(id)` by id races it. Say in the comment that the chunk lands a tick after it links, and that steps order against it with `wait` or a promise a step settles, never a tick id.

Check: in a fixture with `delay_load: ["child"]`, a step that clicks the button showing the lazy tag, awaits `after(globalThis.__RESOLVE_STATE__.lastId + 1)()`, then logs `__RESOLVE_STATE__.lastId`, `__RESOLVE_STATE__.promises.size` and `document.querySelector(".child")` prints `1`, `2` and `null`.
