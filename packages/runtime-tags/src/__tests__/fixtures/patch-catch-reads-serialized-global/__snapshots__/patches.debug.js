// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko_2*content`
{
  "$global:": {
    label: "g2"
  },
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "g2",
    "PatchSetup:": {
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko_2_$global_label#0:7": 0
    }
  }
}
;BgI

// PATCH holding BgI
{
  "$global:": {
    label: "g3"
  },
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "g3",
    "PatchSetup:": {
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-reads-serialized-global/template.marko_2_$global_label#0:7": 0
    }
  }
}
