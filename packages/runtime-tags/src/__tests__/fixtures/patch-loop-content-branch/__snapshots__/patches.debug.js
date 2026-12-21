// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/content#0;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#5;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#6;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#4;/E l%l&;<li><b> </b><!></li>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "a",
      "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#5", {
          "PatchText:#text/0": "11"
        }]
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "b",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#6", {
          "PatchText:#text/0": "22"
        }, 1]
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "c",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": [_.b, {
          "PatchText:#text/0": "3"
        }, 1]
      }
    }
  }]
}
;DTw

// PATCH holding DTw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "c",
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#5", {
          "PatchText:#text/0": "33"
        }]
      }
    }
  }]
}

// PATCH holding DTw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "x",
      "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#6", {
          "PatchText:#text/0": "9"
        }, 1]
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "y",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-branch/template.marko/shell#5", {
          "PatchText:#text/0": "8"
        }]
      }
    }
  }]
}
