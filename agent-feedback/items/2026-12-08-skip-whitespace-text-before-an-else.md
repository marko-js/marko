---
type: bug
impact: med
effort: low
site: packages/runtime-tags/src/translator/core/if.ts › assertHasPrecedingCondition
---

# Let a trailing comment on an `</if>` line keep the `<else>` chain

`assertHasPrecedingCondition` walks back over comment siblings to find the `<if>`, but a comment written on the same line as `</if>` leaves the spaces before it as a sibling too, so `<if=(count > 10)> A </if>   // note` followed by `<else> C </else>` fails with "The `<else>` tag must have a preceding `<if=cond>`", while the same comment on a line of its own compiles. The comment is stripped from the output either way, so its position should not decide whether the chain holds. The shipped `cheatsheet.md` carried exactly this shape in its control-flow example until it was rewritten. `getNextBranchTag`, which collects the chain's branches, skips only comments too, so skipping whitespace in `assertHasPrecedingCondition` alone would let the `<else>` pass the check without joining the chain. Skip whitespace-only text alongside comments in both walks (or drop it before either runs), with a fixture for both comment placements that renders `count` above and below 10.

Check: `pnpm run compile -- -o dom` on `<let/count=11>`, `<if=(count > 10)> A </if>   // note`, `<else> C </else>` (one tag per line) reports the error; moving `// note` to its own line between them compiles.
