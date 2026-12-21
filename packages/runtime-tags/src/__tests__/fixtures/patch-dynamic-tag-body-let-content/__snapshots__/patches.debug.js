// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko !;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/content#0`]
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/content#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko/setup/input_p+c#1": "input_p",
    "PatchSetupValues:": {
      "PatchBindFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko/fill/c#0": "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/content#0"
    },
    "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  "PatchMarkedWrite:input_note": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/subscribers/input_note#3": "input_note"
}
(_.a.f(1), 0)
;CQk

// PATCH holding CQk
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/content#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko/setup/input_p+c#1": "input_p",
    "PatchSetupValues:": {
      "PatchBindFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/tags/card.marko/fill/c#0": "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/content#0"
    },
    "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  "PatchMarkedWrite:input_note": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-let-content/template.marko/subscribers/input_note#3": "input_note"
}
(_.a.f(1), 0)
