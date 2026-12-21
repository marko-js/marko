// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/tags/menu.marko/shell#1; D ;<button> </button>`
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/tags/menu.marko/shell#1", {
      "PatchMarkedWrite:it_onPick": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/template.marko/fn/$onPick#0", _.a = {
        "x/6": {
          id: 1,
          name: "B"
        }
      }),
      "PatchAttr:#button/0 class": "b1",
      "PatchText:#text/1": "B",
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/tags/menu.marko/effect/it_onPick#0"
    }]
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/tags/menu.marko/shell#1", {
      "PatchMarkedWrite:it_onPick": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/template.marko/fn/$onPick#0", _.a = {
        "x/6": {
          id: 1,
          name: "C"
        }
      }),
      "PatchAttr:#button/0 class": "b1",
      "PatchText:#text/1": "C",
      "PatchEffect:": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/tags/menu.marko/effect/it_onPick#0"
    }, {
      "PatchMarkedWrite:it_onPick": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-attr-handler/template.marko/fn/$onPick#0", _.b = {
        "x/6": {
          id: 2,
          name: "D"
        }
      }),
      "PatchAttr:#button/0 class": "b2",
      "PatchText:#text/1": "D",
      "PatchEffect:": _.c
    }]
  }
}
