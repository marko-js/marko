// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-native-dynamic-tag-scriptless/template.marko/content#0; ; `
{
  "PatchDynamicTag:#text/0": [">section", "packages/runtime-tags/src/__tests__/fixtures/patch-native-dynamic-tag-scriptless/template.marko/content#0", {
    class: "two"
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#section/0": {
      "PatchText:#text/0": "two"
    }
  }
}
;BAE

// PATCH holding BAE
{
  "PatchDynamicTag:#text/0": [">article", "packages/runtime-tags/src/__tests__/fixtures/patch-native-dynamic-tag-scriptless/template.marko/content#0", {
    class: "three"
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#article/0": {
      "PatchText:#text/0": "three"
    }
  }
}

// PATCH holding BAE
{
  "PatchDynamicTag:#text/0": [">section", "packages/runtime-tags/src/__tests__/fixtures/patch-native-dynamic-tag-scriptless/template.marko/content#0", {
    class: "four"
  }],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#section/0": {
      "PatchText:#text/0": "four"
    }
  }
}
