// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-example-chat-plain-field/template.marko_1*shell;D ;<p> </p>`
{
  "PatchControl:2#input/1": "hello",
  "PatchBranch:#text/3": [{
    "PatchText:#text/0": "too short"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-example-chat-plain-field/template.marko_1*shell"],
  "PatchChild:BranchScopes:#text/4": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "t1"
    }
  }
}
;CAE

// PATCH holding CAE
{
  "PatchControl:2#input/1": $,
  "PatchBranch:#text/3": 0,
  "PatchChild:BranchScopes:#text/4": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/4": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "t2"
    }
  }
}

// PATCH holding CAE
{
  "PatchControl:2#input/1": $,
  "PatchBranch:#text/3": 0,
  "PatchChild:BranchScopes:#text/4": {
    "PatchPending:#text/0": 1
  }
}
