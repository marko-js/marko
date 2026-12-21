// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-root-attrs/template.marko/shell#0; D/D l&D m;<a class=link><svg viewBox="0 0 1 1"><title></title></svg><span> </span></a>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-root-attrs/template.marko/shell#3;D ;<p> </p>`]
{
  "PatchLoop:#nav/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-root-attrs/template.marko/shell#0", {
    "PatchAttrClassItem:#a/0 active": 0,
    "PatchAttr:#a/0 href": "/a",
    "PatchChild:#childScope/1": {
      "PatchTextContent:#title/0": "a"
    },
    "PatchText:#text/2": "A"
  }, {
    "PatchAttrClassItem:#a/0 active": 1,
    "PatchAttr:#a/0 href": "/b",
    "PatchChild:#childScope/1": {
      "PatchTextContent:#title/0": "b"
    },
    "PatchText:#text/2": "B"
  }],
  "PatchBranch:#main/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-root-attrs/template.marko/shell#3", {
    "PatchText:#text/0": "b"
  }]
}
;CQw

// PATCH holding CQw
{
  "PatchLoop:#nav/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-root-attrs/template.marko/shell#0", {
    "PatchAttrClassItem:#a/0 active": 1,
    "PatchAttr:#a/0 href": "/b",
    "PatchChild:#childScope/1": {
      "PatchTextContent:#title/0": "b"
    },
    "PatchText:#text/2": "B"
  }],
  "PatchBranch:#main/1": 0
}
