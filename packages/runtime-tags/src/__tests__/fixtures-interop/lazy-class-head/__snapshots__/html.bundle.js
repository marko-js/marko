// child.marko
var import_html = require_html();
var import_escape_xml = require_escape_xml();
const _marko_componentType$1 = "a";
const _marko_template$1 = import_html.t(_marko_componentType$1);
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w(`<span id=child>${(0, import_escape_xml.x)(input.value)}</span>`);
}, {
	t: _marko_componentType$1,
	i: true
}, {});

// template.marko
var import_load_tag = require_load_tag();
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_init_components_tag = /* @__PURE__ */ __toESM(require_init_components_tag());
var import_reorderer_renderer = /* @__PURE__ */ __toESM(require_reorderer_renderer());
var import_preferred_script_location_tag = /* @__PURE__ */ __toESM(require_preferred_script_location_tag());
const _marko_componentType = "b";
const _marko_template = import_html.t(_marko_componentType);
const _marko_load_Child = (0, import_load_tag.withLoadAssets)("a", () => _marko_template$1, flush);
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<!DOCTYPE html>");
	(0, import_load_tag.flushDoctype)(out);
	out.w("<html><head><title>Head Flush Test</title>");
	(0, import_load_tag.flushHead)(out);
	out.w("</head>");
	(0, import_load_tag.flushHead)(out);
	out.w("<body>");
	(0, import_render_tag.default)(_marko_load_Child, { "value": input.value }, out, _componentDef, "4");
	(0, import_render_tag.default)(import_init_components_tag.default, {}, out, _componentDef, "5");
	(0, import_render_tag.default)(import_init_components_tag.default, {}, out, _componentDef, "6");
	(0, import_render_tag.default)(import_reorderer_renderer.default, {}, out, _componentDef, "7");
	(0, import_render_tag.default)(import_preferred_script_location_tag.default, {}, out, _componentDef, "8");
	out.w("</body></html>");
}, {
	t: _marko_componentType,
	i: true
}, {});
