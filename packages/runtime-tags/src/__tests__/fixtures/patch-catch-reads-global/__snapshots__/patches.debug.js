// PATCH holding Dgs
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/content#2 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/shell#8`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/shell#8;D ;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/content#3 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/shell#11`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/shell#11;D ;<i> </i>`]
{
  "$global:": {
    label: "g1",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/content#2", {
    "PatchText:#text/0": "g1 early",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/global/$global_label#6 packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/global/$global_p#7",
      "PatchWrite:err_message": "early"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "x"
    }
  }],
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/content#3", {
    "PatchText:#text/0": "g1 late",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/global/$global_label#9 packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-global/template.marko/global/$global_p#10",
      "PatchWrite:err_message": "late"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "x"
    }
  }]
}
(_.a.f("x"), 0)
;D04Y
