// PATCH
{
  "PatchChild:BranchScopes:#text/0": [{
    "PatchPending:#text/0": 1
  }, 1],
  "PatchPending:#text/1": 1
}
`packages/runtime-tags/src/__tests__/fixtures/patch-try-placeholder-after-late-catch/template.marko/content#3`
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-try-placeholder-after-late-catch/template.marko/content#3", {
    "PatchText:#text/0": "boom"
  }]
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/1": {
      "PatchPending:#text/0": 1
    }
  }
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/1": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": 7
      }
    }
  }
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": 6
    }
  }
}
;EAEJ
