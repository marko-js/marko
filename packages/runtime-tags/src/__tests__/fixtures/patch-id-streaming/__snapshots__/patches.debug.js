// PATCH
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchPending:#text/1": 1
  }, 1]
}
`packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#5;/ D l b&;<label> </label><input>`
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchChild:BranchScopes:#text/1": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#5", "b", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.a = "sM_-_b_-childScope0_3-uid",
            "PatchText:#text/1": "b",
            "PatchAttr:#input/2 id": _.a,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }, "c", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.b = "sM_-_c_-childScope0_3-uid",
            "PatchText:#text/1": "c",
            "PatchAttr:#input/2 id": _.b,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }]
    }
  }]
}
;DAU

// PATCH holding DAU
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchPending:#text/1": 1
  }, 1]
}
`packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/content#2`
{
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/content#2", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-childScope0_1-uid",
        "PatchAttr:#input/2 id": _.a,
        "PatchAttr:#input/2 aria-describedby": "sM_-heading"
      },
      "PatchText:#text/1": "caught"
    }
  }]
}
;DSQC

// PATCH holding DSQC
[`packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#3 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#4;/ D l b&%c;<label> </label><input><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#4;b%;<!><!><!>`]
{
  "PatchChild:BranchScopes:#text/1": [{
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.a = "sM_-childScope0_2-uid",
          "PatchText:#text/1": "before",
          "PatchAttr:#input/2 id": _.a,
          "PatchAttr:#input/2 aria-describedby": "sM_-heading"
        }
      },
      "PatchPending:#text/1": 1
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#3", "packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/content#2", "packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/content#1"]
  ]
}
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchChild:BranchScopes:#text/1": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko/shell#5", "d", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.b = "sM_-_d_-childScope0_3-uid",
            "PatchText:#text/1": "d",
            "PatchAttr:#input/2 id": _.b,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }, "b", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.c = "sM_-_b_-childScope0_3-uid",
            "PatchText:#text/1": "b",
            "PatchAttr:#input/2 id": _.c,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }]
    }
  }, 1]
}
;DTw
