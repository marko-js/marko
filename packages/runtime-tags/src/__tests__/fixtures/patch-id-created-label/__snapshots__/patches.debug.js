// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#5; D ;<label> </label>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#3; b%;<input><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#6; ;<label>field</label>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#7 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/tags/card.marko/effect#0;/ b%c&b;<button>clear</button><!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#3", "b", {
    "PatchSetup:": {
      "PatchAttr:#input/0 id": "sM_-_b_-uid"
    },
    "PatchBranch:#text/1": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#5", {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": "sM_-_b_-uid"
      },
      "PatchText:#text/1": "b"
    }]
  }, "a", {
    "PatchSetup:": {
      "PatchAttr:#input/0 id": "sM_-_a_-uid"
    },
    "PatchBranch:#text/1": [_.a, {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": "sM_-_a_-uid"
      },
      "PatchText:#text/1": "a"
    }]
  }],
  "PatchDynamicTag:#text/1": _.c = "^packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/content#0",
  "PatchChild:BranchScopes:#text/1": {
    "PatchSetup:": {
      "PatchAttr:#input/0 id": _.b = "sM_-text1_0-uid-1"
    },
    "PatchBranch:#text/1": [_.d = "packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#6", {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.b
      }
    }]
  },
  "PatchDynamicTag:#text/2": _.c,
  "PatchChild:BranchScopes:#text/2": {
    "PatchSetup:": {
      "PatchAttr:#input/0 id": _.e = "sM_-text2_1-uid-1"
    },
    "PatchBranch:#text/1": [_.d, {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.e
      }
    }]
  },
  "PatchLoop:#text/3": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/shell#7", 1, {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.f = "^^packages/runtime-tags/src/__tests__/fixtures/patch-id-created-label/template.marko/content#1"
      }
    }
  }, 2, {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.f
      }
    }
  }]
}
;D3w
