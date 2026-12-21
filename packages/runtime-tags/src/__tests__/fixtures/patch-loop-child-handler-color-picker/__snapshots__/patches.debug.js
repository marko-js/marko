// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-footer/index.marko/shell#2;/ b&;<button type=button class=color-picker-selection></button>`
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/1": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-footer/index.marko/shell#2", {
        "PatchMarkedWrite:color": "teal",
        "PatchChild:#childScope/0": {
          "PatchAttr:#button/0 aria-label": "teal",
          "PatchAttrStyleItem:#button/0 background-color": "teal",
          "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-selection/index.marko/effect/input_onSelect#0",
          "PatchSetup:": {
            "PatchBind:input_onSelect": _.b = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-footer/index.marko/fn/$onSelect#0"
          }
        }
      }, {
        "PatchMarkedWrite:color": "steelblue",
        "PatchChild:#childScope/0": {
          "PatchAttr:#button/0 aria-label": "steelblue",
          "PatchAttrStyleItem:#button/0 background-color": "steelblue",
          "PatchEffect:": _.a,
          "PatchSetup:": {
            "PatchBind:input_onSelect": _.b
          }
        }
      }, {
        "PatchMarkedWrite:color": "gold",
        "PatchChild:#childScope/0": {
          "PatchAttr:#button/0 aria-label": "gold",
          "PatchAttrStyleItem:#button/0 background-color": "gold",
          "PatchEffect:": _.a,
          "PatchSetup:": {
            "PatchBind:input_onSelect": _.b
          }
        }
      }, {
        "PatchMarkedWrite:color": "sienna",
        "PatchChild:#childScope/0": {
          "PatchAttr:#button/0 aria-label": "sienna",
          "PatchAttrStyleItem:#button/0 background-color": "sienna",
          "PatchEffect:": _.a,
          "PatchSetup:": {
            "PatchBind:input_onSelect": _.b
          }
        }
      }]
    }
  }
}
;DAE

// PATCH holding DAE
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/1": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-footer/index.marko/shell#2", {
        "PatchMarkedWrite:color": "black",
        "PatchChild:#childScope/0": {
          "PatchAttr:#button/0 aria-label": "black",
          "PatchAttrStyleItem:#button/0 background-color": "black",
          "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-selection/index.marko/effect/input_onSelect#0",
          "PatchSetup:": {
            "PatchBind:input_onSelect": "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-handler-color-picker/tags/color-picker-footer/index.marko/fn/$onSelect#0"
          }
        }
      }]
    }
  }
}
