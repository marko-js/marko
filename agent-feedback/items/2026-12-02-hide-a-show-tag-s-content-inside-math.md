---
type: bug
impact: low
effort: med
site: packages/runtime-tags/src/translator/core/show.ts › assertLegalHiddenContext
---

# Hide a `<show>` tag's content inside `<math>`

A hidden `<show>` renders its body in `<t hidden>`, but where the parser is in MathML (a `<math>` or a MathML element other than the text integration points `mi`, `mo`, `mn`, `ms`, `mtext`) the `<t>` is a MathML element, and `[hidden]` hides only HTML elements, so the server-rendered page paints the body that should be hidden. `assertLegalHiddenContext` already rejects parents that discard the wrapper (`discardsWrapperChildren`); a MathML parent needs the same compile error, judged by the parser's namespace at the `<show>` and not only a direct `<math>` parent, or a wrapper that hides there (`<t style=display:none>` does in Chromium and Firefox).

Check: in Chromium or Firefox, `<math><t hidden><mi id=x>x</mi></t></math>` and `<math><mrow><t hidden><mi id=x>x</mi></t></mrow></math>` give `#x` a non-zero `getBoundingClientRect()`. jsdom has no layout, so a fixture cannot show it.
