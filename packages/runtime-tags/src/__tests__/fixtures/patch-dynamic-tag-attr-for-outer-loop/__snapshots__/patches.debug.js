// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko; ;<ul></ul>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/content#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko/shell#0;D%;<li><!></li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/shell#5;b%;<!><!><!>`]
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/shell#5", {
    "PatchDynamicTag:#text/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#ul/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko/shell#0", {
        "PatchDynamicTag:#text/0": _.c = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/content#1",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "x",
          "PatchText:#text/1": 1,
          "PatchText:#text/2": "m"
        }
      }]
    }
  }, {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#ul/0": [_.b, {
        "PatchDynamicTag:#text/0": _.c,
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "y",
          "PatchText:#text/1": 1,
          "PatchText:#text/2": "m"
        }
      }]
    }
  }]
}
;D2M

// PATCH holding D2M
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list2.marko; ;<ol></ol>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list2.marko/shell#0;D%;<li><!></li>`]
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/shell#5", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list2.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#ol/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list2.marko/shell#0", {
        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/content#1",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "y",
          "PatchText:#text/1": 2,
          "PatchText:#text/2": "o"
        }
      }]
    }
  }]
}
;D28

// PATCH holding D28
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/shell#5", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/tags/list.marko/shell#0", {
        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-attr-for-outer-loop/template.marko/content#1",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "z",
          "PatchText:#text/1": 3,
          "PatchText:#text/2": "p"
        }
      }]
    }
  }]
}
