// PATCH
{
  "$global:": {
    theme: "dark"
  },
  "PatchChild:#childScope/2": {
    "PatchMarkedWrite:input_value": 1,
    "PatchChild:#childScope/0": {
      "PatchText:#text/1": "dark",
      "PatchMarkedWrite:input": {
        value: _(["#childScope/2"], "packages/runtime-tags/src/__tests__/fixtures/patch-global-beside-attribute/tags/child.marko_0/value"),
        theme: "dark"
      }
    }
  }
}

// PATCH
{
  "$global:": {
    theme: "dark"
  },
  "PatchChild:#childScope/2": {
    "PatchMarkedWrite:input_value": 2,
    "PatchChild:#childScope/0": {
      "PatchText:#text/1": "dark",
      "PatchMarkedWrite:input": {
        value: _(["#childScope/2"], "packages/runtime-tags/src/__tests__/fixtures/patch-global-beside-attribute/tags/child.marko_0/value"),
        theme: "dark"
      }
    }
  }
}
