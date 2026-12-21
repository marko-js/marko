// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/route-pg.marko", [`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-host.marko/content#0 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-tabs.marko/effect#0;/D l b&;<p> </p><button>+</button>`, `packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/template.marko/shell#0;b%b/0&//D%l&&&b;<!><!><div><!></div><!>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/template.marko/shell#0", {
    "PatchChild:#childScope/1": {
      "PatchSetup:": {
        "PatchVar:#childScope/0": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/route-pg.marko/var/files#1"
      },
      "PatchChild:#childScope/0": {
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-store.marko/effect/input_value#1",
        "PatchSetup:": {
          "PatchBind:#TagVariableChange": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-store.marko/fn/$valueChange#0",
          "PatchWrite:input_value": [{
            path: "a"
          }]
        },
        "PatchSetupValues:": {
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-store.marko/fill/files#2": []
        }
      },
      "PatchChild:#childScope/2": {
        "PatchChild:#childScope/0": {
          "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-host.marko/content#0",
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:#childScope/0": {
              "PatchSetup:": {
                "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-tabs.marko/setup/input_files+input_filesChange#2",
                "PatchBind:input_filesChange": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/route-pg.marko/fn/$filesChange#0"
              },
              "PatchBind:TagVariableChange:tabs": _.a
            },
            "PatchSetup:": {
              "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-tag-var-join/tags/file-host.marko/subscribe/input_files#1"
            }
          }
        }
      }
    }
  }]
}
;EYI
