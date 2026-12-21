// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-row-return/template.marko/content#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-row-return/tags/rows.marko/shell#3;b%;<!><!><!>`]
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-row-return/tags/rows.marko/shell#3", 1, {
      "PatchDynamicTag:#text/0": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-row-return/template.marko/content#1",
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchText:#text/0": 2500
        },
        "PatchText:#text/2": "expensive"
      }
    }, 3, {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchText:#text/0": 800
        },
        "PatchText:#text/2": "cheap"
      }
    }],
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-row-return/tags/rows.marko/setup/input_rows+input_content+pick#2": "input_rows",
    "PatchMarkedWrite:input_rows": [{
      id: 1,
      cents: 2500
    }, {
      id: 3,
      cents: 800
    }]
  }
}
;CxQ
