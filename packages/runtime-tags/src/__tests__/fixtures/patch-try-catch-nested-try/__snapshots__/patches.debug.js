// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-try-catch-nested-try/template.marko_3*content`
{
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "boom"
  }
}
;DAM

// PATCH holding DAM
{
  "PatchChild:BranchScopes:#text/0": [{
    "PatchText:#text/0": "ok",
    "PatchChild:BranchScopes:#text/1": [{
      "PatchPending:#text/0": 1,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "v3"
      }
    }, 1]
  }, 1]
}
