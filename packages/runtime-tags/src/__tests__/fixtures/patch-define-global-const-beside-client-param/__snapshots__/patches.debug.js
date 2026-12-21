// PATCH
{
  "$global:": {
    data: {
      filters: {
        fail: !0,
        label: "b"
      }
    }
  },
  "PatchChild:#childScope/0": {
    "PatchChild:BranchScopes:#text/0": [{
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-global-const-beside-client-param/template.marko/setup/filters_label+x#8": "^^filters_label"
    }]
  },
  "PatchMarkedWrite:filters_label": "b"
}

// PATCH
{
  "$global:": {
    data: {
      filters: {
        fail: !0,
        label: "c"
      }
    }
  },
  "PatchChild:#childScope/0": {
    "PatchChild:BranchScopes:#text/0": [{
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-define-global-const-beside-client-param/template.marko/setup/filters_label+x#8": "^^filters_label"
    }]
  },
  "PatchMarkedWrite:filters_label": "c"
}
