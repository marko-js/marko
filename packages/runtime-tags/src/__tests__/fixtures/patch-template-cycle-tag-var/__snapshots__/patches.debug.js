// PATCH
[`^packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/a-tag.marko;Db%l/b%c&b;<span>a<!></span><!><!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/shell#1;b1bD ;<!><!><em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/template.marko/shell#0;/Db%l/b%c&b&b;<span>a<!></span><!><!><!><!><!>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/template.marko/shell#0", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": 2,
      "PatchChild:#childScope/1": {
        "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/shell#1", {
          "PatchDynamicTag:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/a-tag.marko", 0, 0, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0"],
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": 1,
            "PatchChild:#childScope/1": {
              "PatchBranch:#text/0": [_.a, {
                "PatchDynamicTag:#text/0": [_.b, 0, 0, _.c],
                "PatchChild:BranchScopes:#text/0": {
                  "PatchText:#text/0": 0,
                  "PatchChild:#childScope/1": {
                    "PatchBranch:#text/0": 0
                  }
                },
                "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0": 0
              }]
            }
          },
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0": 10
        }]
      }
    }
  }]
}
;CxU

// PATCH holding CxU
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/template.marko/shell#0", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": 3,
      "PatchChild:#childScope/1": {
        "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/shell#1", {
          "PatchDynamicTag:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/a-tag.marko", 0, 0, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0"],
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": 2,
            "PatchChild:#childScope/1": {
              "PatchBranch:#text/0": [_.a, {
                "PatchDynamicTag:#text/0": [_.b, 0, 0, _.c],
                "PatchChild:BranchScopes:#text/0": {
                  "PatchText:#text/0": 1,
                  "PatchChild:#childScope/1": {
                    "PatchBranch:#text/0": [_.a, {
                      "PatchDynamicTag:#text/0": [_.b, 0, 0, _.c],
                      "PatchChild:BranchScopes:#text/0": {
                        "PatchText:#text/0": 0,
                        "PatchChild:#childScope/1": {
                          "PatchBranch:#text/0": 0
                        }
                      },
                      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0": 0
                    }]
                  }
                },
                "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0": 10
              }]
            }
          },
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-tag-var/tags/b-tag.marko/var/x#0": 20
        }]
      }
    }
  }]
}
