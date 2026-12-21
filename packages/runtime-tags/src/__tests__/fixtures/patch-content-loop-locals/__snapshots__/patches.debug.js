// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/content#1 packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/subscribe/n#3;D l%;<em> </em><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/shell#7;D%;<b><!>!</b>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/tags/list.marko/shell#0;b%;<!><!><!>`]
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/tags/list.marko/shell#0", {
      "PatchDynamicTag:#text/0": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/content#1",
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:label": "a",
        "PatchBranch:#text/1": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/shell#7", {
          "PatchText:#text/0": "a"
        }],
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/setup/n+label#6": "label"
      }
    }, {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:label": "b",
        "PatchBranch:#text/1": [_.b, {
          "PatchText:#text/0": "b"
        }],
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/setup/n+label#6": "label"
      }
    }, {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:label": "c",
        "PatchBranch:#text/1": [_.b, {
          "PatchText:#text/0": "c"
        }],
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/setup/n+label#6": "label"
      }
    }]
  }
}
;Cxo

// PATCH holding Cxo
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/tags/list.marko/shell#0", {
      "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/content#1",
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:label": "c",
        "PatchBranch:#text/1": 0,
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-locals/template.marko/setup/n+label#6": "label"
      }
    }]
  }
}
