// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/keep.marko !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>`
{
  "PatchChild:#childScope/0": {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/keep.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/keep.marko/setup/input_items#2": "input_items",
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/keep.marko/fill/open#1": !1
      },
      "PatchMarkedWrite:input_items": (function*(a) {
        yield* a
      })(_.a = [{
        content: _(["#childScope/0"], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/panel.marko/content#2", 1)
      }, {
        content: _(["#childScope/0"], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/panel.marko/content#0", 1)
      }])
    }
  }
}
{
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input_title": "Note",
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/panel.marko/subscribers/input_title#5": "input_title",
    "PatchMarkedWrite:input_note": (p => p = new Promise((f, r) => _.b = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))(),
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-yielded-content/tags/panel.marko/subscribers/input_note#6": "input_note"
  }
}
(_.b.f("b"), 0)
;DgA
