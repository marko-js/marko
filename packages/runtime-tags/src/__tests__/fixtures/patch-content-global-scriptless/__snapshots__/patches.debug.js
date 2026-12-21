// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/content#1;D ;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/shell#3;/E l%l&;<section><h2> </h2><!></section>`]
{
  "$global:": {
    brand: "Zed"
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "b",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "Zed"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchText:#text/0": "x"
      },
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/content#1",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "Zed"
      }
    }
  }]
}
;Cxg

// PATCH holding Cxg
{
  "$global:": {
    brand: "Zed"
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "c",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "Zed"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchText:#text/0": "x"
      },
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/content#1",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "Zed"
      }
    }
  }]
}

// PATCH holding Cxg
{
  "$global:": {
    brand: "Qux"
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "d",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "Qux"
    }
  },
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchText:#text/0": "x"
      },
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-global-scriptless/template.marko/content#1",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "Qux"
      }
    }
  }]
}
