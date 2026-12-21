// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/content#0 PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/shell#7`, `packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/shell#7;D ;<b> </b>`]
{
  "PatchChild:BranchScopes:#text/0": [{
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/content#0", {
      "PatchPending:#text/0": 1,
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/subscribe/input_detail#1"
      }
    }]
  }, 1],
  "PatchMarkedWrite:input_detail": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/subscribers/input_detail#5": "input_detail"
}
`packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/content#3`
[{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko/content#3", {
    "PatchText:#text/0": "outer"
  }]
}, _.a.r(_.a = new Error("outer"))][0]
;DyYM
