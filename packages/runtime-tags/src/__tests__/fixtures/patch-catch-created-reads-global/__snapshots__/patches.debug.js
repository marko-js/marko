// PATCH holding Dgs
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#3 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/shell#9`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/shell#9;D ;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#4 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/shell#12`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/shell#12;D ;<i> </i>`]
{
  "$global:": {
    label: "g2",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#3", {
    "PatchText:#text/0": "g2 early",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_label#7 packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_p#8",
      "PatchWrite:err_message": "early"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "y"
    }
  }],
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#4", {
    "PatchText:#text/0": "g2 late",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_label#10 packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_p#11",
      "PatchWrite:err_message": "late"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "y"
    }
  }]
}
(_.a.f("y"), 0)
;D04Y

// PATCH holding D04Y
{
  "$global:": {
    label: "g3",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#3", {
    "PatchText:#text/0": "g3 early",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_label#7 packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_p#8",
      "PatchWrite:err_message": "early"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "z"
    }
  }],
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/content#4", {
    "PatchText:#text/0": "g3 late",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_label#10 packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-reads-global/template.marko/global/$global_p#11",
      "PatchWrite:err_message": "late"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "z"
    }
  }]
}
(_.a.f("z"), 0)
