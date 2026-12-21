// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/shell#8 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/tags/child.marko/effect#0;/ Db%l&;<button class=hold>hold <!></button>`
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/shell#8", "a", {
        "PatchMarkedWrite:item_label": "A2",
        "PatchChild:#childScope/0": {
          "PatchText:#text/1": "A2",
          "PatchMarkedWrite:input": {
            actions: {
              read: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 0]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$actions#0")
            },
            label: "A2",
            hold: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 0]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$hold#1")
          }
        }
      }, "b", {
        "PatchMarkedWrite:item_label": "B2",
        "PatchChild:#childScope/0": {
          "PatchText:#text/1": "B2",
          "PatchMarkedWrite:input": {
            actions: {
              read: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 1]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$actions#0")
            },
            label: "B2",
            hold: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 1]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$hold#1")
          }
        }
      }]
    }
  }
}
;CgQ

// PATCH holding CgQ
{
  "PatchChild:BranchScopes:#text/0": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/shell#8", "b", {
        "PatchMarkedWrite:item_label": "B3",
        "PatchChild:#childScope/0": {
          "PatchText:#text/1": "B3",
          "PatchMarkedWrite:input": {
            actions: {
              read: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 0]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$actions#0")
            },
            label: "B3",
            hold: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 0]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$hold#1")
          }
        }
      }, "a", {
        "PatchMarkedWrite:item_label": "A3",
        "PatchChild:#childScope/0": {
          "PatchText:#text/1": "A3",
          "PatchMarkedWrite:input": {
            actions: {
              read: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 1]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$actions#0")
            },
            label: "A3",
            hold: _(["BranchScopes:#text/0", "BranchScopes:#text/0", ["#text/0", 1]], "packages/runtime-tags/src/__tests__/fixtures/patch-bind-ref-streamed-row-moved/template.marko/fn/$hold#1")
          }
        }
      }]
    }
  }
}
