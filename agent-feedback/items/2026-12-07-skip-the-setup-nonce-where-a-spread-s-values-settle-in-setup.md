---
type: perf
impact: low
effort: med
site: packages/runtime-tags/src/translator/visitors/tag/native-tag.ts › injectsNonce
---

# Skip the setup nonce where a spread's values settle in setup

A `<script>` or `<style>` with a spread gets an `_attr_nonce` setup statement unless the spread's own `_attrs` statement is in setup (it reads no binding). A spread of a `<const>` in the same section whose value reads no binding is written by that `<const>`'s signal, which setup calls right after: the `_attr_nonce` before it is overwritten at once, a call no instance uses. Deciding it needs a fact that every binding the spread reads is set during its own section's setup, which no analysis field records today.

Check: `pnpm run compile -- -o dom` on `<let/show=false/><button onClick() { show = true }/><if=show><const/attrs={ nonce: "own" }/><html-style ...attrs>p {}</html-style></if>` prints `_attr_nonce($scope, "a")` followed by `$if_content__attrs($scope, …)`, whose `_attrs` call writes `nonce` again.
