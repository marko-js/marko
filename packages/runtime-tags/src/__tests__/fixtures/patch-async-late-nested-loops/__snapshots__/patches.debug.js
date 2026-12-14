// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_3*content PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_4*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_4*content;D%c%;<em><!>.<!></em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_2*shell PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_3*content=packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_5*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_1*shell; ;<section></section>`]
{
  "PatchLoop:#text/0": ["b", {
    "PatchLoop:#section/0": [{
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_3*content", _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_5*content"]
      ]
    }, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_2*shell"]
  }, "a", {
    "PatchLoop:#section/0": [{
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.a, _.b]
      ]
    }, {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchPending:#text/0": 1
        },
        [_.a, _.b]
      ]
    }, _.c]
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_1*shell"]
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
`packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_5*content`
{
  "PatchLoopItem:#text/0": [1, {
    "PatchLoopItem:#section/0": [1, {
      "PatchCatch:#text/0": [{
        "PatchText:#text/0": "nope"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-async-late-nested-loops/template.marko_5*content"]
    }]
  }]
}
;DT4
