// PATCH
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-async-await-in-loop-removed-try/tags/rows.marko_1_input_promise#0:4/setup": "input_promise",
      "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
        f,
        r(e) {
          p.catch(_ => 0);
          r(e)
        }
      }))()
    }
  }
}
(_.a.f("b"), 0)
