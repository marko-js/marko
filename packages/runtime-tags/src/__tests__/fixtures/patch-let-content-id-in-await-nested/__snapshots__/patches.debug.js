// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/shell#4 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/tags/card.marko/effect#0;/D b%b%l&;<section><button>clear</button><!><!></section>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/content#0",
        "PatchDynamicTag:#text/2": _.a
      }
    }
  }],
  "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.b = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/subscribers/input_p#5": "input_p",
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/subscribers/input_label#7": "input_label"
}
(_.b.f("y"), 0)
;BgI

// PATCH holding BgI
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/content#0",
        "PatchDynamicTag:#text/2": _.a
      }
    }
  }],
  "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.b = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/subscribers/input_p#5": "input_p",
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await-nested/template.marko/subscribers/input_label#7": "input_label"
}
(_.b.f("z"), 0)
