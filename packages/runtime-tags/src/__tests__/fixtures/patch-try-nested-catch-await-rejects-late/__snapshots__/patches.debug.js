// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_2*content PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_5*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_5*content;D ;<b> </b>`]
{
  "PatchChild:BranchScopes:#text/0": [{
    "PatchChild:BranchScopes:#text/0": 0,
    "PatchCatch:#text/0": [{
      "PatchPending:#text/0": 1,
      "PatchSetup:": {
        "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_2_input_detail#0:3/subscribe"
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_2*content"]
  }, 1],
  "PatchMarkedWrite:input_detail": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_0_input_detail#3/subscribers": "input_detail"
}
`packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_4*content`
[{
  "PatchCatch:#text/0": [{
    "PatchText:#text/0": "outer"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-try-nested-catch-await-rejects-late/template.marko_4*content"]
}, _.a.r(_.a = new Error("outer"))][0]
;DzQF
