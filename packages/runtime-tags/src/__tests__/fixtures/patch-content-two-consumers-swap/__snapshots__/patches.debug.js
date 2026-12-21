// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/content#2;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/shell#4;/E l%l&;<section><h2> </h2><!></section>`]
{
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "a",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "x"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "b",
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/content#2",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "x"
      }
    }
  }]
}
;Cxg

// PATCH holding Cxg
{
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "c",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "y"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "d",
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/content#2",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "y"
      }
    }
  }]
}

// PATCH holding Cxg
{
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "c",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "z"
    }
  },
  "PatchBranch:#text/1": 0
}

// PATCH holding Cxg
{
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "e",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "w"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "f",
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-two-consumers-swap/template.marko/content#2",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "w"
      }
    }
  }]
}
