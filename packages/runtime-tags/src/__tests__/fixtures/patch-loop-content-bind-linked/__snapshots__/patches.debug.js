// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/shell#3 packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/setup/open#4;b%;<!><!><!>`
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/shell#3", {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/content#1", 1, {
        label: "a"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/setup/item_content#5": "item_content"
    }, {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/content#1", 1, {
        label: "b"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/setup/item_content#5": "item_content"
    }, {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/content#1", 1, {
        label: "c"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/setup/item_content#5": "item_content"
    }]
  },
  "PatchMarkedWrite:input_note": "y",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/subscribers/input_note#3": "input_note"
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/shell#3", {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/content#1", 1, {
        label: "c"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/tags/list.marko/setup/item_content#5": "item_content"
    }]
  },
  "PatchMarkedWrite:input_note": "z",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind-linked/template.marko/subscribers/input_note#3": "input_note"
}
