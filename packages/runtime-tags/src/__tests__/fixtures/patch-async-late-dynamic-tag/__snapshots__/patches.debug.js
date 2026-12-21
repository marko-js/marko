// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/content#1 PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/shell#7`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/shell#7;D ;<em> </em>`]
{
  "PatchDynamicTag:#text/0": [">div", "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/content#1", {
    class: "box"
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#div/0": {
      "PatchPending:#text/0": 1
    }
  },
  "PatchMarkedWrite:input_q": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/subscribers/input_q#6": "input_q"
}
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#div/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "2"
      }
    }
  }
}
(_.a.f("b"), 0)
;CQw

// PATCH holding CQw
{
  "PatchDynamicTag:#text/0": [">section", "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/content#1", {
    class: "box"
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#section/0": {
      "PatchPending:#text/0": 1
    }
  },
  "PatchMarkedWrite:input_q": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-async-late-dynamic-tag/template.marko/subscribers/input_q#6": "input_q"
}
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#section/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "3"
      }
    }
  }
}
(_.a.f("c"), 0)
