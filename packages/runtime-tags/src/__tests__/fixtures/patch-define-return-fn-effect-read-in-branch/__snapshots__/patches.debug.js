// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/shell#5; 0&b b ;<p></p><button class=call>call</button><pre></pre>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/shell#5", {
    "PatchMarkedWrite:title": "y",
    "PatchChild:#childScope/1": {
      "PatchMarkedWrite:title": "a"
    },
    "PatchBind:fn": ["#childScope/1", "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/fn/$_return#0"],
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/effect/fn#2 packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/effect/title#3"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/shell#5", {
    "PatchMarkedWrite:title": "y",
    "PatchChild:#childScope/1": {
      "PatchMarkedWrite:title": "b"
    },
    "PatchBind:fn": ["#childScope/1", "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/fn/$_return#0"],
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/effect/fn#2 packages/runtime-tags/src/__tests__/fixtures/patch-define-return-fn-effect-read-in-branch/template.marko/effect/title#3"
  }]
}
