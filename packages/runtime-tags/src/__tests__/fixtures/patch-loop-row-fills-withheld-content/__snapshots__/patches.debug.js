// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/shell#4 packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/setup/open#5;/ b&;<div class=panel></div>`
{
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/shell#4", {
    "PatchMarkedWrite:p_text": "T0b",
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/subscribers/p_text#6": "p_text",
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/tags/panel.marko/setup/input_content#1": _.a = "input_content",
      "PatchSetup:": {
        "PatchBind:input_content": _.b = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/content#1"
      }
    }
  }, {
    "PatchMarkedWrite:p_text": "T1b",
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/template.marko/subscribers/p_text#6": "p_text",
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-fills-withheld-content/tags/panel.marko/setup/input_content#1": _.a,
      "PatchSetup:": {
        "PatchBind:input_content": _.b
      }
    }
  }]
}
;CAM
