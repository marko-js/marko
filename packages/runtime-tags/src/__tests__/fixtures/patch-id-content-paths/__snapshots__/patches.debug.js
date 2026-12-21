// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#5;// D l b%c&b&b;<label> </label><input><!><!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/tags/field.marko; D l b%;<label> </label><input><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#2;/ D l b%c&b;<label> </label><input><!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#3;/ D l b%c&b;<label> </label><input><!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#7;b%;<!><!><!>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#5", {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.a = "sM_-childScope0_2-childScope0_0-uid",
          "PatchText:#text/1": "first",
          "PatchAttr:#input/2 id": _.a
        },
        "PatchDynamicTag:#text/3": 0
      }
    }
  }],
  "PatchDynamicTag:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/tags/field.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#2"],
  "PatchChild:BranchScopes:#text/1": {
    "PatchAttr:#label/0 for": _.b = "sM_-text1_4-uid",
    "PatchText:#text/1": "dynamic",
    "PatchAttr:#input/2 id": _.b,
    "PatchAttr:#input/2 aria-describedby": $,
    "PatchDynamicTag:#text/3": "^^packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#2",
    "PatchChild:BranchScopes:#text/3": {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.c = "sM_-text1_4-text3_0-childScope0_3-uid",
          "PatchText:#text/1": "content",
          "PatchAttr:#input/2 id": _.c
        },
        "PatchDynamicTag:#text/3": 0
      }
    }
  },
  "PatchChild:#childScope/2": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#7", {
      "PatchDynamicTag:#text/0": _.e = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#3",
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.d = "sM_-childScope2_6-0-text0_1-childScope0_5-uid",
            "PatchAttr:#input/2 id": _.d
          },
          "PatchText:#text/1": "b",
          "PatchDynamicTag:#text/3": 0
        }
      }
    }, {
      "PatchDynamicTag:#text/0": _.e,
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.f = "sM_-childScope2_6-1-text0_1-childScope0_5-uid",
            "PatchAttr:#input/2 id": _.f
          },
          "PatchText:#text/1": "c",
          "PatchDynamicTag:#text/3": 0
        }
      }
    }]
  }
}
;GcEK

// PATCH holding GcEK
`packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#6;// D l b%c&b&b;<label> </label><input><!><!><!><!>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#6", {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.a = "sM_-childScope0_2-childScope0_0-uid",
          "PatchText:#text/1": "other",
          "PatchAttr:#input/2 id": _.a
        },
        "PatchDynamicTag:#text/3": 0
      }
    }
  }, 1],
  "PatchDynamicTag:#text/1": [">section", "packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#2", {
    name: "dynamic"
  }],
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#section/0": {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.b = "sM_-text1_4-childScope0_3-uid",
          "PatchText:#text/1": "content",
          "PatchAttr:#input/2 id": _.b
        },
        "PatchDynamicTag:#text/3": 0
      }
    }
  },
  "PatchChild:#childScope/2": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/shell#7", {
      "PatchDynamicTag:#text/0": _.d = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-id-content-paths/template.marko/content#3",
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.c = "sM_-childScope2_6-0-text0_1-childScope0_5-uid",
            "PatchAttr:#input/2 id": _.c
          },
          "PatchText:#text/1": "c",
          "PatchDynamicTag:#text/3": 0
        }
      }
    }, {
      "PatchDynamicTag:#text/0": _.d,
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.e = "sM_-childScope2_6-1-text0_1-childScope0_5-uid",
            "PatchAttr:#input/2 id": _.e
          },
          "PatchText:#text/1": "a",
          "PatchDynamicTag:#text/3": 0
        }
      }
    }]
  }
}
;GcEO
