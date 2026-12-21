// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#2;/D l&;<section> </section>`, `packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#6 !#childScope/1>packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/tags/toggle.marko/effect#0;/D l&/ D l&;<div> </div><button> </button>`]
{
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "SHOWN_title2"
    }
  }],
  "PatchBranch:#text/3": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#6", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "SHOWN_name2p"
    },
    "PatchChild:#childScope/1": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/tags/toggle.marko/setup/input_user_bio+input_user_name+open#2": "input_user_bio input_user_name",
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/tags/toggle.marko/fill/open#1": !1
      },
      "PatchMarkedWrite:input_user_bio": "BIO_2o",
      "PatchMarkedWrite:input_user_name": "SHOWN_name2o"
    }
  }]
}
;D1A

// PATCH holding D1A
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#4;/D l&;<div> </div>`
{
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-unread-input/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "SHOWN_name3"
    }
  }, 1],
  "PatchBranch:#text/3": 0
}
;D3A
