// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/template.marko/shell#2 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/tags/outer.marko/effect#0;/ b%c&b;<button>x</button><!><!><!>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/tags/outer.marko/setup/input_promise#3": "input_promise",
      "PatchSetupValues:": {
        "PatchBindFill:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/tags/outer.marko/fill/c#2": "^packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/template.marko/content#0"
      },
      "PatchSetup:": {
        "PatchWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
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
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-let-content-id-created-client-if-await-settled/template.marko/subscribers/input_label#3": "input_label"
}
(_.a.f(0), 0)
;CAM
