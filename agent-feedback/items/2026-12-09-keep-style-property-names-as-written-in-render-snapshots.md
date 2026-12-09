---
type: dx
impact: med
effort: low
site: packages/runtime-tags/src/__tests__/utils/track-mutations.ts › normalizeTree
---

# Keep style property names as written in render snapshots

`normalizeTree` camelCases every `style` declaration's property before sorting, so `render*.md` shows `background-color:red` and the invalid `backgroundColor:red` identically, and a custom property `--brandColor` as `-BrandColor`. A render snapshot therefore cannot catch a regression that writes a camelCased (invalid) style key, and it misreports custom properties. Sorting alone (with trimmed names) would keep snapshots order-stable without rewriting names; expect broad `render*.md` churn.

Check: `pnpm test -- --grep "runtime-tags/translator attr-style-kebab-keys "` then compare `__snapshots__/render-ssr.debug.md` (`-BrandColor:blue;backgroundColor:red`) with `writes.debug.html` (`background-color:red;--brandColor:blue`).
