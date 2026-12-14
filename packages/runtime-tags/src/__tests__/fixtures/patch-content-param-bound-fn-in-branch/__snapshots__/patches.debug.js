// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko_2*shell; ;<button class=call>call</button>`
{
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input_title": "b",
    "PatchChild:BranchScopes:#text/0": {
      "PatchBind:fn": ["^packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/tags/wrap.marko_0/fn", ["#childScope/0"]],
      "PatchBranch:#text/0": [{
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko_2_fn#1:3"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko_2*shell"]
    }
  }
}
;CAM

// PATCH holding CAM
{
  "PatchChild:#childScope/0": {
    "PatchMarkedWrite:input_title": "c",
    "PatchChild:BranchScopes:#text/0": {
      "PatchBind:fn": ["^packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/tags/wrap.marko_0/fn", ["#childScope/0"]],
      "PatchBranch:#text/0": [{
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko_2_fn#1:3"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-content-param-bound-fn-in-branch/template.marko_2*shell"]
    }
  }
}
