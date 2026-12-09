// PATCH
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchPending:#text/1": 1
  }, 1]
}
`packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko_5*shell;/ D l b&;<label> </label><input>`
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchChild:BranchScopes:#text/1": {
      "PatchLoop:#text/0": ["b", {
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
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko_5*shell"]
    }
  }, 1]
}
;DAU

// PATCH holding DAU
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchPending:#text/1": 1
  }, 1]
}
`packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko_3*content`
{
  "PatchCatch:#text/1": {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-childScope0_1-uid",
        "PatchAttr:#input/2 id": _.a,
        "PatchAttr:#input/2 aria-describedby": "sM_-heading"
      },
      "PatchText:#text/1": "caught"
    }
  }
}
;DSg

// PATCH holding DSg
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchPending:#text/1": 1
  }, 1]
}
{
  "PatchChild:BranchScopes:#text/1": [{
    "PatchChild:BranchScopes:#text/1": {
      "PatchLoop:#text/0": ["d", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.a = "sM_-_d_-childScope0_3-uid",
            "PatchText:#text/1": "d",
            "PatchAttr:#input/2 id": _.a,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }, "b", {
        "PatchChild:#childScope/0": {
          "PatchSetup:": {
            "PatchAttr:#label/0 for": _.b = "sM_-_b_-childScope0_3-uid",
            "PatchText:#text/1": "b",
            "PatchAttr:#input/2 id": _.b,
            "PatchAttr:#input/2 aria-describedby": "sM_-heading"
          }
        }
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-id-streaming/template.marko_5*shell"]
    }
  }, 1]
}
