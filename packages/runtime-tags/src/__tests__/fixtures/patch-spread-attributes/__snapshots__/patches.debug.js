// PATCH
{
  "PatchAttrs:#a/0": {
    href: "/static",
    class: "y",
    "data-id": "7"
  },
  "PatchText:#text/1": "b",
  "PatchBranch:#text/2": 0
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-spread-attributes/template.marko/shell#4 !packages/runtime-tags/src/__tests__/fixtures/patch-spread-attributes/template.marko/effect/input_img#2; ;<img>`
{
  "PatchAttrs:#a/0": {
    href: "/static",
    class: "y"
  },
  "PatchText:#text/1": "b",
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-spread-attributes/template.marko/shell#4", {
    "PatchAttrs:#img/0": {
      alt: "hero",
      src: "/i.png",
      width: 10
    }
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchAttrs:#a/0": {
    href: "/static",
    class: "y"
  },
  "PatchText:#text/1": "b",
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-spread-attributes/template.marko/shell#4", {
    "PatchAttrs:#img/0": {
      alt: "hero",
      src: "/j.png"
    }
  }]
}
