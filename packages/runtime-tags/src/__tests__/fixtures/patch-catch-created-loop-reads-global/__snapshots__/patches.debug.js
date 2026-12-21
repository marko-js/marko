// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/content#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/shell#6;D%c%;<i><!>:<!></i>`]
{
  "$global:": {
    label: "b"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/content#1", {
    "PatchText:#text/0": "late",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/global/$global_label#7 join,packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/subscribe/input_n#2"
    },
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/shell#6", {
      "PatchText:#text/0": 0,
      "PatchText:#text/1": "b"
    }, {
      "PatchText:#text/0": 1,
      "PatchText:#text/1": "b"
    }]
  }],
  "PatchMarkedWrite:input_n": 2,
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/subscribers/input_n#4": "input_n"
}
;CUo

// PATCH holding CUo
{
  "$global:": {
    label: "c"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/content#1", {
    "PatchText:#text/0": "late",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/global/$global_label#7 join,packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/subscribe/input_n#2"
    },
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/shell#6", {
      "PatchText:#text/0": 0,
      "PatchText:#text/1": "c"
    }, {
      "PatchText:#text/0": 1,
      "PatchText:#text/1": "c"
    }]
  }],
  "PatchMarkedWrite:input_n": 2,
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-loop-reads-global/template.marko/subscribers/input_n#4": "input_n"
}
