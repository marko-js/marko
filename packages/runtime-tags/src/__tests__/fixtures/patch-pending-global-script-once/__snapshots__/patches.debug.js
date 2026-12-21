// PATCH
{
  "$global:": {
    brand: "b"
  },
  "PatchChild:BranchScopes:#text/0": {
    "PatchPending:#text/0": 1,
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-pending-global-script-once/template.marko/effect/input_label#0"
  },
  "PatchMarkedWrite:input_label": "a"
}

// PATCH
{
  "$global:": {
    brand: "b"
  },
  "PatchChild:BranchScopes:#text/0": {
    "PatchPending:#text/0": 1,
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-pending-global-script-once/template.marko/effect/input_label#0"
  },
  "PatchMarkedWrite:input_label": "c"
}
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "c"
    }
  }
}
