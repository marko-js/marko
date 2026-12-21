// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#3;D%b%;<em><!><!></em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#2;b%;<!><!><!>`]
{
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#2", {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#3", {
        "PatchText:#text/0": "b",
        "PatchSetup:": {
          "PatchText:#text/1": 1
        }
      }, {
        "PatchText:#text/0": "b",
        "PatchSetup:": {
          "PatchText:#text/1": 2
        }
      }]
    }]
  }
}
;BwY

// PATCH holding BwY
{
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": 0
  }
}

// PATCH holding BwY
{
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#2", {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-param-branch-loop-closure/template.marko/shell#3", {
        "PatchText:#text/0": "d",
        "PatchSetup:": {
          "PatchText:#text/1": 1
        }
      }, {
        "PatchText:#text/0": "d",
        "PatchSetup:": {
          "PatchText:#text/1": 2
        }
      }]
    }]
  }
}
