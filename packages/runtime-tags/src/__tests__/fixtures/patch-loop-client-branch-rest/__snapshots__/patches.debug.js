// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/shell#1 !packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/effect#0; D l%b%;<button> </button><!><!><!>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/shell#1", "a", {
    "PatchMarkedWrite:x": 1,
    "PatchText:#text/1": "a",
    "PatchMarkedWrite:rest": {
      x: 1,
      y: 2
    },
    "PatchMarkedWrite:$rest": {
      id: "a",
      y: 2
    },
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#3": "rest",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/x#4": "x",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#5": "$rest",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/fill/open#2": !0
    }
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/shell#1", "a", {
    "PatchMarkedWrite:x": $,
    "PatchText:#text/1": "a",
    "PatchMarkedWrite:rest": {
      z: 3
    },
    "PatchMarkedWrite:$rest": {
      id: "a",
      z: 3
    },
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#3": "rest",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/x#4": "x",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#5": "$rest",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/fill/open#2": !0
    }
  }, "b", {
    "PatchMarkedWrite:x": $,
    "PatchText:#text/1": "b",
    "PatchMarkedWrite:rest": {
      w: 4
    },
    "PatchMarkedWrite:$rest": {
      id: "b",
      w: 4
    },
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#3": "rest",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/x#4": "x",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/setup/rest#5": "$rest",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-client-branch-rest/template.marko/fill/open#2": !0
    }
  }]
}
