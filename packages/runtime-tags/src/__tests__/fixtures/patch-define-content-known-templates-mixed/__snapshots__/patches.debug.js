// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko;D%;<div><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko_1*shell;b/b/b%c&b&b;<!><!><!><!><!><!><!>`]
{
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": [">p", 0, {
            content: {
              content: _(["BranchScopes:#text/0", "#childScope/0"], "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_1*content", 1)
            }
          }],
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:BranchScopes:#p/0": {
              "PatchText:#text/1": "b"
            }
          }
        }
      },
      "PatchMarkedWrite:input_label": "b",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_0_input_label#3/subscribers": "input_label"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko_1*shell"]
}
;D0I

// PATCH holding D0I
[`packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/a.marko;D%;<section><!></section>`, `packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_1*content !packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_1`]
{
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/a.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_1*content",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/1": "c"
          }
        }
      },
      "PatchMarkedWrite:input_label": "c",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_0_input_label#3/subscribers": "input_label"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko_1*shell"]
}
;D0s

// PATCH holding D0s
{
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/b.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchDynamicTag:#text/0": [">p", 0, {
            content: {
              content: _(["BranchScopes:#text/0", "#childScope/0"], "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_1*content", 1)
            }
          }],
          "PatchChild:BranchScopes:#text/0": {
            "PatchChild:BranchScopes:#p/0": {
              "PatchText:#text/1": "d"
            }
          }
        }
      },
      "PatchMarkedWrite:input_label": "d",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/tags/host.marko_0_input_label#3/subscribers": "input_label"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-define-content-known-templates-mixed/template.marko_1*shell"]
}
