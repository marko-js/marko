// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko", [`packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_1*content PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_2*content=packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_3*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_3*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko_1*shell !#childScope/1>#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko_0;b%b// bD%l%c&b&b;<!><!><button>toggle</button><div><!></div><!><!><!><!>`]
{
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/1": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_1*content",
        "PatchChild:BranchScopes:#text/1": {
          "PatchCatch:#text/0": [{
            "PatchText:#text/0": "boom first"
          }, "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_3*content"]
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko_1_input_content#0:5/setup": "input_content",
        "PatchSetupValues:": {
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko_0_open#6/fill": !1
        },
        "PatchSetup:": {
          "PatchBind:input_content": "^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_1*content"
        }
      },
      "PatchMarkedWrite:input_fail": !0,
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_0_input_fail#3/subscribers": "input_fail",
      "PatchMarkedWrite:input_x": "first",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_0_input_x#4/subscribers": "input_x"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko_1*shell"]
}
;D0o

// PATCH holding D0o
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko", {
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/1": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_1*content",
        "PatchChild:BranchScopes:#text/1": {
          "PatchChild:BranchScopes:#text/0": [{
              "PatchText:#text/0": "second"
            },
            ["packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_2*content", "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_3*content"]
          ]
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko_1_input_content#0:5/setup": "input_content",
        "PatchSetupValues:": {
          "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/tags/wrap.marko_0_open#6/fill": !1
        },
        "PatchSetup:": {
          "PatchBind:input_content": "^packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_1*content"
        }
      },
      "PatchMarkedWrite:input_fail": !1,
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_0_input_fail#3/subscribers": "input_fail",
      "PatchMarkedWrite:input_x": "second",
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/child.marko_0_input_x#4/subscribers": "input_x"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-try-recover-bundled/template.marko_1*shell"]
}
