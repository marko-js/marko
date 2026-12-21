// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0;/D l&;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/content#0;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/shell#2;b%;<!><!><!>`]
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/shell#2", {
      "PatchDynamicTag:#text/0": [">main", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/content#0", {
        class: "wide"
      }],
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:BranchScopes:#main/0": {
          "PatchDynamicTag:#text/0": "^^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0",
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:#childScope/0": {
              "PatchText:#text/0": "b"
            }
          }
        }
      }
    }]
  }
}
;DS4

// PATCH holding DS4
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/shell#2", {
      "PatchDynamicTag:#text/0": [">a", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/tags/wide.marko/content#0", {
        class: "wide",
        href: "/c"
      }],
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:BranchScopes:#a/0": {
          "PatchDynamicTag:#text/0": "^^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0",
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:#childScope/0": {
              "PatchText:#text/0": "c"
            }
          }
        }
      }
    }]
  }
}

// PATCH holding DS4
{
  "PatchDynamicTag:#text/0": [">p", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-shows-content-by-input/template.marko/content#0", {
    open: !0
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#p/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "d"
      }
    }
  }
}
