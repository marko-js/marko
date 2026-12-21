// PATCH
{
  "PatchBranch:#text/0": 0,
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchPending:#text/0": 1
    }
  }
}
{
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "two"
      }
    }
  }
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-hidden-before-content/template.marko/shell#4;D ;<p class=error> </p>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-hidden-before-content/template.marko/shell#4", {
    "PatchText:#text/0": "bad"
  }],
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchPending:#text/0": 1
    }
  }
}
{
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "three"
      }
    }
  }
}
;CgM

// PATCH holding CgM
{
  "PatchBranch:#text/0": 0,
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchPending:#text/0": 1
    }
  }
}
{
  "PatchChild:#childScope/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "four"
      }
    }
  }
}
