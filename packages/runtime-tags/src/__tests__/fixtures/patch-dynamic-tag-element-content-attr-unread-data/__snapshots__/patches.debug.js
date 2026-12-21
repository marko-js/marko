// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#6;D ;<p> </p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#2`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#7;D ;<b> </b>`]
{
  "PatchDynamicTag:#text/0": [">div", "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#0", {}],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#div/0": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#6", 1, {
        "PatchText:#text/0": "b 1"
      }, 2, {
        "PatchText:#text/0": "b 2"
      }]
    }
  },
  "PatchChild:#childScope/1": {
    "PatchDynamicTag:#text/0": [">section", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#2", {
      class: "b"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#section/0": {
        "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#7", 1, {
          "PatchText:#text/0": "b 1"
        }, 2, {
          "PatchText:#text/0": "b 2"
        }]
      }
    }
  }
}
;DTw

// PATCH holding DTw
{
  "PatchDynamicTag:#text/0": [">div", 0, {}],
  "PatchChild:#childScope/1": {
    "PatchDynamicTag:#text/0": [">section", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#2", {
      class: "c"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#section/0": {
        "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#7", 1, {
          "PatchText:#text/0": "c 1"
        }]
      }
    }
  }
}

// PATCH holding DTw
{
  "PatchDynamicTag:#text/0": [">main", "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#0", {}],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#main/0": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#6", 1, {
        "PatchText:#text/0": "d 1"
      }, 2, {
        "PatchText:#text/0": "d 2"
      }]
    }
  },
  "PatchChild:#childScope/1": {
    "PatchDynamicTag:#text/0": [">main", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/content#2", {
      class: "d"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#main/0": {
        "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-element-content-attr-unread-data/template.marko/shell#7", 1, {
          "PatchText:#text/0": "d 1"
        }, 2, {
          "PatchText:#text/0": "d 2"
        }]
      }
    }
  }
}
