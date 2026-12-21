// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko", [`packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#0 PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/shell#4=packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko/shell#0 !#childScope/1>#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko/effect#0;b%b// bD%l%c&b&b;<!><!><button>toggle</button><div><!></div><!><!><!><!>`]
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko/shell#0", {
    "PatchChild:#childScope/1": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#0",
        "PatchChild:BranchScopes:#text/1": {
          "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#3", {
            "PatchText:#text/0": "boom first"
          }]
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko/setup/input_content#2": "input_content",
        "PatchSetupValues:": {
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko/fill/open#1": !1
        },
        "PatchSetup:": {
          "PatchBind:input_content": "^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#0"
        }
      },
      "PatchMarkedWrite:input_fail": !0,
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/subscribers/input_fail#5": "input_fail",
      "PatchMarkedWrite:input_x": "first",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/subscribers/input_x#6": "input_x"
    }
  }]
}
;D0Y

// PATCH holding D0Y
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko", {
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko/shell#0", {
    "PatchChild:#childScope/1": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#0",
        "PatchChild:BranchScopes:#text/1": {
          "PatchChild:BranchScopes:#text/0": [{
              "PatchText:#text/0": "second"
            },
            ["packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/shell#4", "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#3"]
          ]
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko/setup/input_content#2": "input_content",
        "PatchSetupValues:": {
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko/fill/open#1": !1
        },
        "PatchSetup:": {
          "PatchBind:input_content": "^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/content#0"
        }
      },
      "PatchMarkedWrite:input_fail": !1,
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/subscribers/input_fail#5": "input_fail",
      "PatchMarkedWrite:input_x": "second",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko/subscribers/input_x#6": "input_x"
    }
  }]
}
