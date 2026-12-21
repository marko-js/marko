// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#5;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/shell#24; ; `, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/message.marko/shell#0;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#11 packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/subscribe/mounted#13 packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/subscribe/value_length#14!#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/effect/rest#1 #childScope/2>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/effect/rest#1;0 b&0 b&=ClosureScopes:3;<button></button><button></button>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#16`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/shell#4;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko/shell#6;D%b%;<div class=actions><!><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/shell#19 !#childScope/1>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko/effect#1 packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/effect#7; D/E l b%l&l;<form><div><label> </label><textarea></textarea><!></div></form>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/template.marko/shell#0 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/effect#4;// b& D l&;<li></li><output> </output>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/template.marko/shell#0", "a", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_message_id": "a",
      "PatchChild:#childScope/0": {
        "PatchBranch:#li/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/message.marko/shell#0", {
          "PatchDynamicTag:#text/0": _.b = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#5",
          "PatchChild:BranchScopes:#text/0": {
            "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/shell#24", {
              "PatchText:#text/0": "one"
            }, 1]
          }
        }]
      },
      "PatchAttr:#output/1 data-id": "a",
      "PatchSetup:": {
        "PatchText:#text/2": "no"
      },
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fill/mounted#18": !1
      }
    }
  }, "b", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_message_id": "b",
      "PatchChild:#childScope/0": {
        "PatchBranch:#li/0": [_.a, {
          "PatchDynamicTag:#text/0": _.b,
          "PatchChild:BranchScopes:#text/0": {
            "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/shell#19", {
              "PatchChild:#childScope/1": {
                "PatchSetup:": {
                  "PatchText:#text/0": "Message",
                  "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko/setup/input_value+input_valueChange#4",
                  "PatchBind:input_valueChange": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fn/$valueChange#0",
                  "PatchBind:input_onKeyDown": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fn/$onKeyDown#1"
                },
                "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko/shell#6", {
                  "PatchBranch:#text/0": 0,
                  "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#11",
                  "PatchChild:BranchScopes:#text/1": {
                    "PatchChild:#childScope/0": {
                      "PatchAttr:#button/0 aria-label": "Cancel",
                      "PatchAttrs:#button/0": [{
                        type: "button",
                        onClick: _([
                          ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1"
                        ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fn/$onClick#2")
                      }, {
                        "aria-label": 1
                      }],
                      "PatchBranch:#button/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/shell#4", {
                        "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/content#16"
                      }]
                    },
                    "PatchSetup:": {
                      "PatchVar:#childScope/2": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/var/$submitButton#10",
                      "PatchWrite:$cancelButton": _([
                        ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1", "#childScope/0"
                      ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/getter/$el#0"),
                      "PatchWrite:$submitButton": _([
                        ["#text/0", 1], "#childScope/0", "#childScope/0", "BranchScopes:#li/0", "BranchScopes:#text/0", "BranchScopes:#text/0", "#childScope/1", "BranchScopes:#text/2", "BranchScopes:#text/1", "#childScope/2"
                      ], "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/btn.marko/getter/$el#0")
                    },
                    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/setup/input_message_id+mounted+value_length#23": "^^^input_message_id"
                  }
                }],
                "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/text-area.marko/effect/input_onKeyDown#2"
              },
              "PatchSetupValues:": {
                "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fill/value#20": "two"
              }
            }]
          }
        }]
      },
      "PatchAttr:#output/1 data-id": "b",
      "PatchSetup:": {
        "PatchText:#text/2": "no"
      },
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-attr-tag-content-in-branch/tags/own-message.marko/fill/mounted#18": !1
      }
    }
  }]
}
;I5QvAQ
