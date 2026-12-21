// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/content#0; b ;<label>body</label><input>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#1; ;<div></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#2; ;<section></section>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#1", {
    "PatchAttrContent:#div/0": _.b = "^^packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/content#0",
    "PatchChild:BranchScopes:#div/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-0-div0_0-uid",
        "PatchAttr:#input/1 id": _.a
      }
    }
  }, {
    "PatchAttrContent:#div/0": _.b,
    "PatchChild:BranchScopes:#div/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.c = "sM_-1-div0_0-uid",
        "PatchAttr:#input/1 id": _.c
      }
    }
  }],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#2", {
    "PatchAttrContent:#section/0": _.b,
    "PatchChild:BranchScopes:#section/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.d = "sM_-0-section0_1-uid",
        "PatchAttr:#input/1 id": _.d
      }
    }
  }, {
    "PatchAttrContent:#section/0": _.b,
    "PatchChild:BranchScopes:#section/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.e = "sM_-1-section0_1-uid",
        "PatchAttr:#input/1 id": _.e
      }
    }
  }]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#1", {
    "PatchAttrContent:#div/0": _.b = "^^packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/content#0",
    "PatchChild:BranchScopes:#div/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-0-div0_0-uid",
        "PatchAttr:#input/1 id": _.a
      }
    }
  }],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-native-content/template.marko/shell#2", {
    "PatchAttrContent:#section/0": _.b,
    "PatchChild:BranchScopes:#section/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.c = "sM_-0-section0_1-uid",
        "PatchAttr:#input/1 id": _.c
      }
    }
  }]
}
