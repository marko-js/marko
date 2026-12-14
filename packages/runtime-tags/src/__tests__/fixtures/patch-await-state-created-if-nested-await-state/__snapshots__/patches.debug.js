// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_1*shell PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_2*content packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_1_n#0:6/setup;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_2*content PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_3*content;D l%;<p> </p><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_3*content;D ;<b> </b>`]
{
  "PatchBranch:#text/2": [{
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_2_q#4/fill": (p => p = new Promise((f, r) => _.a = {
          f,
          r(e) {
            p.catch(_ => 0);
            r(e)
          }
        }))()
      },
      "PatchChild:BranchScopes:#text/1": {}
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-await-state-created-if-nested-await-state/template.marko_1*shell"]
}
(_.a.f("k"), 0)
;CQ4
