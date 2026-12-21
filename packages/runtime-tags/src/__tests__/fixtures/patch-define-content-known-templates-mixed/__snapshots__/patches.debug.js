// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko;D%;<div><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/content#0 !packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/effect#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko/shell#1;b/b/b%c&b&b;<!><!><!><!><!><!><!>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko/shell#1", {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": [">p", "^^^packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/content#0", {}],
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:BranchScopes:#p/0": {
              "PatchText:#text/1": "b"
            }
          }
        }
      },
      "PatchMarkedWrite:input_label": "b",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/subscribers/input_label#3": "input_label"
    }
  }]
}
;D0o

// PATCH holding D0o
`packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/a.marko;D%;<section><!></section>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko/shell#1", {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/a.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/content#0",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/1": "c"
          }
        }
      },
      "PatchMarkedWrite:input_label": "c",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/subscribers/input_label#3": "input_label"
    }
  }]
}
;D0s

// PATCH holding D0s
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko/shell#1", {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": [">p", "^^^packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/content#0", {}],
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:BranchScopes:#p/0": {
              "PatchText:#text/1": "d"
            }
          }
        }
      },
      "PatchMarkedWrite:input_label": "d",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko/subscribers/input_label#3": "input_label"
    }
  }]
}
