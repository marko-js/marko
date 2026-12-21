// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7,`
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7", {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/effect/input_label#2"
    }],
    "PatchPending:#text/1": 1
  },
  "PatchMarkedWrite:input_label": "b"
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7,`
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7", {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/effect/input_label#2"
    }],
    "PatchPending:#text/1": 1
  },
  "PatchMarkedWrite:input_label": "c"
}
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "c"
    }
  }
}
;CAI

// PATCH holding CAI
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7", {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/effect/input_label#2"
    }],
    "PatchPending:#text/1": 1,
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "c"
    }
  },
  "PatchMarkedWrite:input_label": "c"
}

// PATCH holding CAI
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/shell#7", {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-held-script-reads-once/template.marko/effect/input_label#2"
    }],
    "PatchPending:#text/1": 1,
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "d"
    }
  },
  "PatchMarkedWrite:input_label": "d"
}
