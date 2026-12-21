// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#3;D ;<li> </li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#1; ;<ul></ul>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#0;D%b%;<li><!><!></li>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#0", "a", {
    "PatchText:#text/0": "a",
    "PatchBranch:#text/1": 0
  }, "b", {
    "PatchText:#text/0": "b",
    "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#1", {
      "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#3", {
        "PatchText:#text/0": "x"
      }]
    }]
  }]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#0", "b", {
    "PatchText:#text/0": "b",
    "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#1", {
      "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-branch/template.marko/shell#3", {
        "PatchText:#text/0": "x"
      }, {
        "PatchText:#text/0": "y"
      }]
    }]
  }, "c", {
    "PatchText:#text/0": "c",
    "PatchBranch:#text/1": 0
  }]
}
