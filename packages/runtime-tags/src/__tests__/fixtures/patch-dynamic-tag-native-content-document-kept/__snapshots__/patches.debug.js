// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_2*shell;b%;<!><!><!>`
{
  "PatchLoop:#text/2": [{
    "PatchDynamicTag:#text/0": [">span", 0, {
      label: "x",
      content: {
        content: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_1*content", 1)
      }
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "b"
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_2*shell"],
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_0_input_label#5/subscribers": "input_label"
}
;CgI

// PATCH holding CgI
{
  "PatchLoop:#text/2": [{
    "PatchDynamicTag:#text/0": [">span", 0, {
      label: "x",
      content: {
        content: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_1*content", 1)
      }
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_2*shell"],
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_0_input_label#5/subscribers": "input_label"
}

// PATCH holding CgI
{
  "PatchLoop:#text/2": [{
    "PatchDynamicTag:#text/0": [">span", 0, {
      label: "y",
      content: _.a = {
        content: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_1*content", 1)
      }
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }, {
    "PatchDynamicTag:#text/0": [">span", 0, {
      label: "x",
      content: _.a
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "c"
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_2*shell"],
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-native-content-document-kept/template.marko_0_input_label#5/subscribers": "input_label"
}
