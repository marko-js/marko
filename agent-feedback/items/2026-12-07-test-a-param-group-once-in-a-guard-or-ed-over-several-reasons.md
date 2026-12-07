---
type: perf
impact: low
effort: low
site: packages/runtime-tags/src/translator/util/write-guard.ts › getWriteGuardForAny
---

# Test a param group once in a guard or-ed over several reasons

`getWriteGuardForAny` or-s each reason's guard, so reasons that share a param group test it once each: a section whose nodes read `input.x + k` and `input.x + z` writes its marker guard as `$wg__input_x || $wg__k || $wg__input_x || $wg__z`, and repeats it at every effect, subscription and link statement of the section. No page receives anything different, and no fixture has the shape; it is server module text per template. Direction: collect the groups the reasons test and or each group's check once, as `orEachParamGroup` does for one reason.

Check: `pnpm run compile -- -o html` on a template of `<define/Outer|{ k }|><define/Inner|{ z }|><i>${input.x + k}</i><b>${input.x + z}</b><script>console.log(1)</script></define><Inner z=input.z/></define><Outer k=input.k/>` prints a `_script` call whose last argument is `$wg__input_x || ($wg__k) || $wg__input_x || ($wg__z)`.
