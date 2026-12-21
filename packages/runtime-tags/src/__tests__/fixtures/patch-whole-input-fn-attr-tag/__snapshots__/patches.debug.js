// PATCH
{
  "PatchMarkedWrite:input_label": "b",
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input": {
      read: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-whole-input-fn-attr-tag/template.marko/fn/$read#0"),
      onRead: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-whole-input-fn-attr-tag/template.marko/fn/$onRead#1"),
      opt: {
        v: "b",
        *[Symbol.iterator]() {
          yield this
        }
      }
    }
  }
}
