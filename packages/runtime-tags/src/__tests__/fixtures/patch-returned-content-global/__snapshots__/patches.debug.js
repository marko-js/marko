// PATCH
[`^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/two.marko,<i></i>`, `^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_1*shell;D%;<header><!></header>`, `packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/template.marko_1*shell;b/b/b1b1bD l b%c&b&b;<!><!><!><!><!><s> </s><div></div><!><!><!><!>`]
{
  "$global:": {
    x: 2
  },
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/two.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_item#12/var"],
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_item#12/var": {
          content: _(["BranchScopes:#text/0", "#childScope/0"], "=packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content", 1)
        },
        "PatchDynamicTag:#text/2": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content",
        "PatchChild:BranchScopes:#text/2": {
          "PatchText:#text/0": 2
        },
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_value#13/var": "b",
        "PatchAttrContent:#div/5": _.a,
        "PatchChild:BranchScopes:#div/5": {
          "PatchText:#text/0": 2
        },
        "PatchBranch:#text/6": [{
          "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": 2
          }
        }, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_1*shell"]
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/template.marko_1*shell"]
}
;Eao

// PATCH holding Eao
{
  "$global:": {
    x: 3
  },
  "PatchBranch:#text/0": 0
}

// PATCH holding Eao
{
  "$global:": {
    x: 4
  },
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/two.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_item#12/var"],
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_item#12/var": {
          content: _(["BranchScopes:#text/0", "#childScope/0"], "=packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content", 1)
        },
        "PatchDynamicTag:#text/2": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content",
        "PatchChild:BranchScopes:#text/2": {
          "PatchText:#text/0": 4
        },
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_0_value#13/var": "d",
        "PatchAttrContent:#div/5": _.a,
        "PatchChild:BranchScopes:#div/5": {
          "PatchText:#text/0": 4
        },
        "PatchBranch:#text/6": [{
          "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/host.marko_1*content",
          "PatchChild:BranchScopes:#text/0": {
            "PatchText:#text/0": 4
          }
        }, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/tags/wrap.marko_1*shell"]
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-returned-content-global/template.marko_1*shell"]
}
