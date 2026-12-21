// PATCH
{
  "$global:": {
    brand: "Acme Co",
    locale: "fr"
  },
  "PatchText:#text/0": "Store!",
  "PatchAttr:#p/1 title": "fr",
  "PatchText:#text/2": "Acme Co",
  "PatchChild:#childScope/3": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-client-intersections/tags/price-card.marko/setup/input_label+qty#2": "input_label",
    "PatchMarkedWrite:input_label": "Gadget"
  },
  "PatchChild:#childScope/4": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-client-intersections/tags/promo-tag.marko/setup/input_text+seen#2": ""
  },
  "PatchChild:#childScope/5": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-client-intersections/tags/site-footer.marko/setup/input_year+frozen#1": "input_year",
    "PatchMarkedWrite:input_year": 2027
  }
}
