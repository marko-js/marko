// PATCH holding Gg8
[`packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/shell#10 PatchAwaitBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/shell#13;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/shell#13;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/content#3 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/shell#12`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/shell#12;D ;<b> </b>`]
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
    "PatchMarkedWrite:input_other": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))(),
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/subscribers/input_other#9": "input_other",
    "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/content#3", {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchText:#text/0": "fixed"
        }
      },
      "PatchPending:#text/1": 1,
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/subscribe/input_other#5"
      },
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "o2"
      }
    }]
  },
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko/subscribers/input_label#7": "input_label",
  "PatchMarkedWrite:brand": "bmce!",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko/subscribers/brand#8": "brand"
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
;GzY

// PATCH holding GzY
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
    "PatchMarkedWrite:input_other": (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))(),
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/subscribers/input_other#9": "input_other",
    "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/content#3", {
      "PatchChild:#childScope/0": {
        "PatchSetup:": {
          "PatchText:#text/0": "fixed"
        }
      },
      "PatchPending:#text/1": 1,
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/tags/card.marko/subscribe/input_other#5"
      },
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "o3"
      }
    }]
  },
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko/subscribers/input_label#7": "input_label",
  "PatchMarkedWrite:brand": "cmce!",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-catch-settled-while-other-pends/template.marko/subscribers/brand#8": "brand"
}
(_.a.f("o3"), 0)
