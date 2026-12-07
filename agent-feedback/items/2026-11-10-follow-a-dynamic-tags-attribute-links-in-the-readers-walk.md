---
type: bug
impact: med
effort: med
site: packages/runtime-tags/src/translator/util/solve-reasons.ts › forEachDerivedStep
---

# Follow a dynamic tag's attribute links in the readers walk and the registration step

A dynamic tag's attributes derive what each template its name may be reads them by (`setTagAttrDerives`), but every attribute merges into the tag's expression, and the readers walk in `solve-reasons.ts` and the registration step in `module-registrations.ts` (`resolveReason`, `resolveTemplateReason`) read `derives` from that merged expression, which has none. So both still stop at the tag: a template passed through such an attribute to a known template that reads it on the client is written to the page but never registered, so the client renders nothing. A known tag works because each attribute keeps its own expression. Direction: let the walk follow a merged member's own derives, and link what a spread and attribute tags pass too. The walk maps a derived binding's reasons through the read's `callSiteExprs` (`forEachDerivedStep`), so `setTagAttrDerives` must then pass the call site's `KnownExprs` to `setDerivedFrom` again.

Check: a fixture with `tags/item.marko` `<em>${input.label}</em>`, `tags/frame.marko` `<let/n=0/><button onClick() { n++ }>${n}</button><section><${input.item} label=`${input.label} ${n}`/></section>`, and `template.marko` importing both and rendering `<${input.framed ? Frame : null} item=Item label=input.label/>`, steps `{ framed: true, label: "a" }` then a click on the button: the resumed page's update shows `<section />` (`REMOVE: section > em`), where a client render shows `<em>a 1</em>`. The same through `<frame item=Item label=input.label/>` renders correctly.
