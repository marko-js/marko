// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#5 PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#6;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#6;D%c%;<em><!>.<!></em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#4 PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#5=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/content#2;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#3; ;<section></section>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#3", "b", {
    "PatchLoop:#section/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#4", {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/shell#5", _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/content#2"]
      ]
    }]
  }, "a", {
    "PatchLoop:#section/0": [_.a, {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.b, _.c]
      ]
    }, {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.b, _.c]
      ]
    }]
  }]
}
{
  "PatchLoopItem:#text/0": [0, {
    "PatchLoopItem:#section/0": [0, {
      "PatchChild:BranchScopes:#text/0": [{
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "b",
          "PatchText:#text/1": "x"
        }
      }, 1]
    }]
  }]
}
{
  "PatchLoopItem:#text/0": [1, {
    "PatchLoopItem:#section/0": [0, {
      "PatchChild:BranchScopes:#text/0": [{
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "a",
          "PatchText:#text/1": "2"
        }
      }, 1]
    }]
  }]
}
`packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/content#2`
{
  "PatchLoopItem:#text/0": [1, {
    "PatchLoopItem:#section/0": [1, {
      "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko/content#2", {
        "PatchText:#text/0": "nope"
      }]
    }]
  }]
}
;DT4
