// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/shell#7 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/tags/card.marko/effect#0;/D b%l&;<section><button>clear</button><!></section>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/shell#7", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/content#0"
      }
    }
  }],
  "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_p#8": "input_p",
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_label#11": "input_label",
  "PatchMarkedWrite:input_tag": "span",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_tag#10": "input_tag"
}
(_.a.f("y"), 0)
;BgI

// PATCH holding BgI
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/shell#7", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/content#0"
      }
    }
  }],
  "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_p#8": "input_p",
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_label#11": "input_label",
  "PatchMarkedWrite:input_tag": "i",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-client-branch-bound-await/template.marko/subscribers/input_tag#10": "input_tag"
}
(_.a.f("z"), 0)
