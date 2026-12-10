// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_1*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_4*shell; ; `, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/message.marko_1*shell;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3*content packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3_mounted#0:9/subscribe packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3_value_length#2:3/subscribe!#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_0_rest#7 #childScope/2>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_0_rest#7;0 b&0 b&=ClosureScopes:3;<button></button><button></button>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_5*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_2*shell;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko_1*shell;D%b%;<div class=actions><!><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2*shell !#childScope/1>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko_0 packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2; D/E l b%l&l;<form><div><label> </label><textarea></textarea><!></div></form>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/template.marko_1*shell !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_0;// b& D l&;<li></li><output> </output>`]
{
  "PatchLoop:#text/0": ["a", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_message_id": "a",
      "PatchChild:#childScope/0": {
        "PatchBranch:#li/0": [{
          "PatchDynamicTag:#text/0": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_1*content",
          "PatchChild:BranchScopes:#text/0": {
            "PatchBranch:#text/0": [1, {
              "PatchText:#text/0": "one"
            }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_4*shell"]
          }
        }, _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/message.marko_1*shell"]
      },
      "PatchAttr:#output/1 data-id": "a",
      "PatchSetup:": {
        "PatchText:#text/2": "no"
      },
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_0_mounted#9/fill": !1
      }
    }
  }, "b", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_message_id": "b",
      "PatchChild:#childScope/0": {
        "PatchBranch:#li/0": [{
          "PatchDynamicTag:#text/0": _.a,
          "PatchChild:BranchScopes:#text/0": {
            "PatchBranch:#text/0": [{
              "PatchChild:#childScope/1": {
                "PatchSetup:": {
                  "PatchText:#text/0": "Message",
                  "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko_0_input_value#6_input_valueChange#7/setup",
                  "PatchBind:input_valueChange": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2/valueChange",
                  "PatchBind:input_onKeyDown": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2/onKeyDown"
                },
                "PatchBranch:#text/2": [{
                  "PatchBranch:#text/0": 0,
                  "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3*content",
                  "PatchChild:BranchScopes:#text/1": {
                    "PatchChild:#childScope/0": {
                      "PatchAttr:#button/0 aria-label": "Cancel",
                      "PatchAttrs:#button/0": [{
                        type: "button",
                        onClick: _([
                          ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1"
                        ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3/onClick")
                      }, {
                        "aria-label": 1
                      }],
                      "PatchBranch:#button/0": [{
                        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_5*content"
                      }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_2*shell"]
                    },
                    "PatchSetup:": {
                      "PatchVar:#childScope/2": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3_$submitButton#6/var",
                      "PatchWrite:$cancelButton": _([
                        ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1", "#childScope/0"
                      ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_0_#button#0"),
                      "PatchWrite:$submitButton": _([
                        ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1", "#childScope/2"
                      ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko_0_#button#0")
                    },
                    "PatchChild:#childScope/2": {
                      "PatchSetup:": {
                        "PatchBind:icon_content": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_6*content"
                      }
                    },
                    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_3_input_message_id#0:8_mounted#0:9_value_length#2:3/setup": "^^^input_message_id"
                  }
                }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko_1*shell"],
                "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko_0_input_onKeyDown#9"
              },
              "PatchSetupValues:": {
                "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2_value#2/fill": "two"
              }
            }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_2*shell"]
          }
        }, _.b]
      },
      "PatchAttr:#output/1 data-id": "b",
      "PatchSetup:": {
        "PatchText:#text/2": "no"
      },
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko_0_mounted#9/fill": !1
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/template.marko_1*shell"]
}
;I5QvAQ
