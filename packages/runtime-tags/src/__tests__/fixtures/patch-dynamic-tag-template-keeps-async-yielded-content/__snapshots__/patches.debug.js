// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>`
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko",
  "PatchChild:BranchScopes:#text/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko/setup/input_items#2": "input_items",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko/setup/input_later#3": "input_later",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/tags/keep.marko/fill/open#1": !1
    },
    "PatchMarkedWrite:input_items": (async function*(_, f, v, l, i, p = a => l = new Promise((r, j) => {
      f = _.r = r;
      _.j = j
    }), a = ((_.f = v => {
      f(v);
      a.push(p())
    }), [p()])) {
      for (i of a) v = await i, i != l && (yield v);
      return v
    })(_.a = {}),
    "PatchMarkedWrite:input_later": (p => p = new Promise((f, r) => _.b = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  }
}
(_.a.f(_.c = {
  content: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/template.marko/content#0", 1)
}), _.a.r(), 0)
{
  "PatchMarkedWrite:input_yielded": "yielded",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/template.marko/subscribers/input_yielded#5": "input_yielded"
}
(_.b.f(_.b = {
  content: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/template.marko/content#2", 1)
}), 0)
{
  "PatchMarkedWrite:input_later": "later",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-async-yielded-content/template.marko/subscribers/input_later#6": "input_later"
}
;CgA
