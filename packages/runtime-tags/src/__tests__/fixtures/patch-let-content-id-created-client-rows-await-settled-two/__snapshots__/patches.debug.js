// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/template.marko/shell#2 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/tags/outer.marko/effect#0;/ b%c&b;<button>x</button><!><!><!>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/tags/outer.marko/setup/input_promise#3": "input_promise",
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/tags/outer.marko/fill/rows#2": [_.a = _(["BranchScopes:#text/0"], "packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/template.marko/content#0", 1), _.a]
      },
      "PatchSetup:": {
        "PatchWrite:input_promise": (p => p = new Promise((f, r) => _.b = {
          f,
          r(e) {
            p.catch(_ => 0);
            r(e)
          }
        }))()
      }
    }
  }],
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-rows-await-settled-two/template.marko/subscribers/input_label#3": "input_label"
}
(_.b.f(0), 0)
;CAM
