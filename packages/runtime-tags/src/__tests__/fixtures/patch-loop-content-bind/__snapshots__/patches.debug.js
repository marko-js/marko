// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/shell#2 packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/setup/open#3;b%;<!><!><!>`
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/shell#2", {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/content#0", 1, {
        label: "a"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/setup/item_content#4": "item_content"
    }, {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/content#0", 1, {
        label: "b"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/setup/item_content#4": "item_content"
    }, {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/content#0", 1, {
        label: "c"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/setup/item_content#4": "item_content"
    }]
  },
  "PatchMarkedWrite:input_note": "y",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/subscribers/input_note#2": "input_note"
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/shell#2", {
      "PatchMarkedWrite:item_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/content#0", 1, {
        label: "c"
      }),
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/tags/list.marko/setup/item_content#4": "item_content"
    }]
  },
  "PatchMarkedWrite:input_note": "z",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-bind/template.marko/subscribers/input_note#2": "input_note"
}
