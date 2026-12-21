---
type: perf
impact: low
effort: med
site: packages/runtime-tags/src/translator/util/references.ts › isTagVarUsed
---

# Ignore discarded reads of DOM tag variables

Native elements and HTML comments allocate a node binding when Babel sees a reference in unused content. This adds a resume marker and scope data for each rendered instance. Check whether the reference survives before deciding to emit a marker for the variable.

Check by compiling `<div/x/><define/Unused><button onClick() { console.log(x) }/></define>` to optimized HTML. It calls `_el_mark` and `_scope`, as does the same example with `<html-comment/x>hello</html-comment>` in place of the div. Removing the unused define drops both calls.
