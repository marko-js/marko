// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#3; ;<div></div>`
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#3", {
    "PatchBranch:#div/0": 0
  }]
}
;CgM

// PATCH holding CgM
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/content#1;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#5;/D l%c&b;<p> </p><!><!><!>`]
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#3", {
    "PatchBranch:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#5", {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "l",
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/content#1",
        "PatchChild:BranchScopes:#text/1": {
          "PatchText:#text/0": "x"
        }
      }
    }]
  }]
}
;Cxw

// PATCH holding Cxw
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#3", {
    "PatchBranch:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#5", {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "m",
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/content#1",
        "PatchChild:BranchScopes:#text/1": {
          "PatchText:#text/0": "y"
        }
      }
    }]
  }]
}

// PATCH holding Cxw
{
  "PatchBranch:#main/0": 0
}

// PATCH holding Cxw
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#3", {
    "PatchBranch:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/shell#5", {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "n",
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-branch-nested/template.marko/content#1",
        "PatchChild:BranchScopes:#text/1": {
          "PatchText:#text/0": "z"
        }
      }
    }]
  }]
}
