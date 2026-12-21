// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/template.marko/content#2`, `packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/tags/code-block.marko/shell#2;D ;<div> </div>`]
{
  "$global:": {
    theme: "t"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/template.marko/content#2", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchWrite:input_cursor": {
          test: /x/g,
          content: _._["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/template.marko/fn/$cursor#0"]
        },
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/tags/code-block.marko/global/$global_theme#1",
        "PatchWrite:input_text": "axbx"
      },
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/tags/code-block.marko/shell#2", {
        "PatchHtml:#text/0": "a<b class=t>cursor</b>b<b class=t>cursor</b>"
      }]
    }
  }]
}
;DRII

// PATCH holding DRII
{
  "$global:": {
    theme: "u"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/template.marko/content#2", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchWrite:input_cursor": {
          test: /x/g,
          content: _._["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/template.marko/fn/$cursor#0"]
        },
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/tags/code-block.marko/global/$global_theme#1",
        "PatchWrite:input_text": "axbx"
      },
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-input-object-method-global-in-created-catch/tags/code-block.marko/shell#2", {
        "PatchHtml:#text/0": "a<b class=u>cursor</b>b<b class=u>cursor</b>"
      }]
    }
  }]
}
