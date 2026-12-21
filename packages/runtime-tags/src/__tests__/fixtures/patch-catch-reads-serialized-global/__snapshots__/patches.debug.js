// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko/content#2`
{
  "$global:": {
    label: "g2"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko/content#2", {
    "PatchText:#text/0": "g2",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko/global/$global_label#5"
    }
  }]
}
;ByI

// PATCH holding ByI
{
  "$global:": {
    label: "g3"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko/content#2", {
    "PatchText:#text/0": "g3",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko/global/$global_label#5"
    }
  }]
}
