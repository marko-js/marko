// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/content#1 #childScope/0> #childScope/1>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/shell#7;D ;<u> </u>`]
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/content#1", {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "x: x",
        "PatchLoop:#text/1": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/shell#7", {
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/effect/text+item#5"
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchEffect:": _.a
        }],
        "PatchEffect:": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-define-two-calls-effects-once/tags/panel.marko/effect/detail#3",
        "PatchMarkedWrite:text": "x",
        "PatchMarkedWrite:detail": "x: x"
      },
      "PatchChild:#childScope/1": {
        "PatchText:#text/0": "k: x",
        "PatchLoop:#text/1": [_.b, {
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchEffect:": _.a
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchEffect:": _.a
        }],
        "PatchEffect:": _.c,
        "PatchSetup:": {
          "PatchWrite:text": "k"
        },
        "PatchMarkedWrite:detail": "k: x"
      }
    }]
  }
}
;C4o
