// PATCH holding GhA
[`packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_4*content PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_7*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_7*content;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_3*content PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_6*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_6*content;D ;<b> </b>`]
{
  "$global:": {
    brand: "bmce"
  },
  "PatchChild:BranchScopes:#text/2": {
    "PatchPending:#text/0": 1
  },
  "PatchChild:#childScope/3": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchPending:#text/0": 1
    },
    "PatchChild:BranchScopes:#text/1": 0,
    "PatchMarkedWrite:input_other": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))(),
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_0_input_other#6/subscribers": "input_other",
    "PatchCatch:#text/1": [{
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchText:#text/0": "fixed"
        }
      },
      "PatchPending:#text/1": 1,
      "PatchSetup:": {
        "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_3_input_other#0:6/subscribe"
      },
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "o2"
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_3*content"]
  },
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko_0_input_label#6/subscribers": "input_label",
  "PatchMarkedWrite:brand": "bmce!",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko_0_brand#10/subscribers": "brand"
}
(_.a.f("o2"), 0)
{
  "PatchChild:BranchScopes:#text/2": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "s2"
    }
  },
  "PatchChild:#childScope/3": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "s2"
      }
    }
  }
}
;G2w

// PATCH holding G2w
{
  "$global:": {
    brand: "cmce"
  },
  "PatchChild:BranchScopes:#text/2": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "s3"
    }
  },
  "PatchChild:#childScope/3": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchPending:#text/0": 1,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "s3"
      }
    },
    "PatchChild:BranchScopes:#text/1": 0,
    "PatchMarkedWrite:input_other": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))(),
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_0_input_other#6/subscribers": "input_other",
    "PatchCatch:#text/1": [{
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchText:#text/0": "fixed"
        }
      },
      "PatchPending:#text/1": 1,
      "PatchSetup:": {
        "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_3_input_other#0:6/subscribe"
      },
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "o3"
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko_3*content"]
  },
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko_0_input_label#6/subscribers": "input_label",
  "PatchMarkedWrite:brand": "cmce!",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko_0_brand#10/subscribers": "brand"
}
(_.a.f("o3"), 0)
