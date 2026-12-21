// PATCH
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": _.a = "^^input_label ^x"
      },
      "PatchMarkedWrite:x": "y"
    },
    "PatchBranch:#text/1": [, {
      "PatchChild:#childScope/0": {
        "PatchChild:#childScope/0": {
          "PatchChild:#childScope/0": {
            "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": "^^input_label z",
            "PatchMarkedWrite:z": "y"
          }
        },
        "PatchBranch:#text/1": [, {
          "PatchChild:#childScope/0": {
            "PatchChild:#childScope/0": {
              "PatchChild:#childScope/0": {
                "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": _.a
              },
              "PatchMarkedWrite:x": "y"
            }
          }
        }]
      }
    }]
  },
  "PatchMarkedWrite:input_label": "b"
}

// PATCH
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchChild:#childScope/0": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": _.a = "^^input_label ^x"
      },
      "PatchMarkedWrite:x": "z"
    },
    "PatchBranch:#text/1": [, {
      "PatchChild:#childScope/0": {
        "PatchChild:#childScope/0": {
          "PatchChild:#childScope/0": {
            "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": "^^input_label z",
            "PatchMarkedWrite:z": "z"
          }
        },
        "PatchBranch:#text/1": [, {
          "PatchChild:#childScope/0": {
            "PatchChild:#childScope/0": {
              "PatchChild:#childScope/0": {
                "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-nested-param-sources-recursive/template.marko/setup/input_label+x+z#7": _.a
              },
              "PatchMarkedWrite:x": "z"
            }
          }
        }]
      }
    }]
  },
  "PatchMarkedWrite:input_label": "c"
}
