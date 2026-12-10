// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_1*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/template.marko_1*content,<em>x</em>`]
{
  "$global:": {
    p: !0
  },
  "PatchChild:#childScope/2": {
    "PatchDynamicTag:#text/0": [">p", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_1*content"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#p/0": {
        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/template.marko_1*content"
      }
    }
  }
}
;CxI

// PATCH holding CxI
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_2*content;D%;<div class=wrap><!></div>`
{
  "$global:": {
    p: !1
  },
  "PatchChild:#childScope/2": {
    "PatchDynamicTag:#text/0": ["^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_2*content", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_1*content"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/tags/fwd.marko_1*content",
      "PatchChild:BranchScopes:#text/0": {
        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-global-choice-caller-content-beside-other-state/template.marko_1*content"
      }
    }
  }
}
;CxY
