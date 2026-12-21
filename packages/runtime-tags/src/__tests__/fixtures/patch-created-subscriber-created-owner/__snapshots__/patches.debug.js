// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/template.marko/shell#0 #childScope/0>PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/shell#6=packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#0;b/b%c&b;<!><!><!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/shell#6;D ;<p> </p>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/template.marko/shell#0", {
    "PatchChild:#childScope/0": {
      "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#0", {
        "PatchChild:#childScope/0": {
          "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#1",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": "SHOWN_message1",
            "PatchText:#text/1": "a",
            "PatchSetup:": {
              "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/subscribe/input_label#2"
            }
          }
        }
      }],
      "PatchMarkedWrite:input_label": "a",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/subscribers/input_label#5": "input_label"
    }
  }]
}
;D1w

// PATCH holding D1w
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/template.marko/shell#0", {
    "PatchChild:#childScope/0": {
      "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#0", {
        "PatchChild:#childScope/0": {
          "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#1",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": "SHOWN_message2",
            "PatchText:#text/1": "b",
            "PatchSetup:": {
              "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/subscribe/input_label#2"
            }
          }
        }
      }],
      "PatchMarkedWrite:input_label": "b",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/subscribers/input_label#5": "input_label"
    }
  }]
}

// PATCH holding D1w
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/template.marko/shell#0", {
    "PatchChild:#childScope/0": {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchText:#text/0": "ok"
        },
        ["packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/shell#6", "packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/content#0"]
      ],
      "PatchMarkedWrite:input_label": "c",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-created-subscriber-created-owner/tags/child.marko/subscribers/input_label#5": "input_label"
    }
  }]
}
