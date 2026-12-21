// PATCH
`^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/tags/one.marko,<i>one</i>`
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/tags/one.marko",
  "PatchText:#text/2": "one b",
  "PatchChild:BranchScopes:#text/3": {
    "PatchText:#text/0": "b"
  },
  "PatchMarkedWrite:input_id": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/template.marko/subscribers/input_id#5": "input_id"
}
;CAA

// PATCH holding CAA
`^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/tags/two.marko,<b>two</b>`
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/tags/two.marko",
  "PatchText:#text/2": "two c",
  "PatchChild:BranchScopes:#text/3": {
    "PatchText:#text/0": "c"
  },
  "PatchMarkedWrite:input_id": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/template.marko/subscribers/input_id#5": "input_id"
}
;CQM

// PATCH holding CQM
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/tags/one.marko",
  "PatchText:#text/2": "one d",
  "PatchChild:BranchScopes:#text/3": {
    "PatchText:#text/0": "d"
  },
  "PatchMarkedWrite:input_id": "d",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-join-member-filled/template.marko/subscribers/input_id#5": "input_id"
}
