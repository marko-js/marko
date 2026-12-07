---
type: perf
impact: low
effort: med
site: packages/runtime-tags/src/translator/util/signals.ts › writeHTMLResumeStatements
---

# Leave the params a section's markers test out of its branch link

A section's link statement is `marker || scope && link && _resume_branch(id)`, and `isWrittenWithoutAny` leaves out the arm, or one link reason, only where the markers test every param it tests. A reason with one param group the markers cover and one they do not stays whole, so the arm tests again what the `||` before it has found false: in `$wg__input_x || $wg__z || ($wi__input_x || $wi__k || $wi__z) && ($wg__input_x || $wg__k) && _resume_branch($scope2_id)` only `k`'s group can run the call. No page receives anything different, and no fixture has the shape; it is server module text per template. Direction: build the arm's two guards from the groups left once those whose params the markers test are removed, by group instead of by reason.

Check: in `define-closure-constant-param-marker-places-scope`, change `<Outer k=1/>` to `<Outer k=input.k/>` in `tags/child.marko` and run `pnpm run compile -- -o html` on that file: the `Inner` body ends with `$wg__input_x || ($wg__z) || ($wi__input_x || $wi__k || ($wi__z)) && ($wg__input_x || ($wg__k)) && _resume_branch($scope2_id);`.
