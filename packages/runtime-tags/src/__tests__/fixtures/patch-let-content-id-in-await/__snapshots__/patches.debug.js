// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/shell#3 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/tags/card.marko/effect#0;/D b%b%l&;<section><button>clear</button><!><!></section>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/content#0",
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
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/subscribers/input_p#4": "input_p",
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/subscribers/input_label#6": "input_label"
}
(_.b.f("y"), 0)
;BgI

// PATCH holding BgI
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/content#0",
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
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/subscribers/input_p#4": "input_p",
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-in-await/template.marko/subscribers/input_label#6": "input_label"
}
(_.b.f("z"), 0)
