// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/content#1 packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/subscribe/n#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/shell#7;b%;<!><!><!>`]
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": [">span", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/content#1", {
      label: "x"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "b"
      }
    }
  }]
}
;CxI

// PATCH holding CxI
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": [">span", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/content#1", {
      label: "x"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }]
}

// PATCH holding CxI
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": [">span", _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko/content#1", {
      label: "y"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }, {
    "PatchDynamicTag:#text/0": [">span", _.a, {
      label: "x"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }]
}
