// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko/shell#2; ;<button class=call>call</button>`
{
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input_title": "b",
    "PatchChild:BranchScopes:#text/0": {
      "PatchBind:fn": ["^", "#childScope/0", "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/tags/wrap.marko/fn/$fn#0"],
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko/shell#2", {
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko/effect/fn#1"
      }]
    }
  }
}
;CAM

// PATCH holding CAM
{
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input_title": "c",
    "PatchChild:BranchScopes:#text/0": {
      "PatchBind:fn": ["^", "#childScope/0", "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/tags/wrap.marko/fn/$fn#0"],
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko/shell#2", {
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko/effect/fn#1"
      }]
    }
  }
}
