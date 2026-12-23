// template.marko
var import_html = require_html();
var import_load_tag = require_load_tag();
var import_escape_xml = require_escape_xml();
var import_init_components_tag = /* @__PURE__ */ __toESM(require_init_components_tag());
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_reorderer_renderer = /* @__PURE__ */ __toESM(require_reorderer_renderer());
var import_preferred_script_location_tag = /* @__PURE__ */ __toESM(require_preferred_script_location_tag());
const _marko_componentType = "__tests__/template.marko";
const _marko_template = import_html.t(_marko_componentType);
const _marko_component = {
	onCreate() {
		this.state = { count: 0 };
	},
	increment() {
		this.state.count++;
	}
};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<!doctype html>");
	(0, import_load_tag.flushDoctype)(out);
	out.w("<html>");
	out.w("<head>");
	(0, import_load_tag.flushHead)(out);
	out.w("</head>");
	(0, import_load_tag.flushHead)(out);
	out.w("<body>");
	out.w("<button>");
	out.w((0, import_escape_xml.x)(state.count));
	out.w("</button>");
	(0, import_render_tag.default)(import_init_components_tag.default, {}, out, _componentDef, "4");
	(0, import_render_tag.default)(import_reorderer_renderer.default, {}, out, _componentDef, "5");
	(0, import_render_tag.default)(import_preferred_script_location_tag.default, {}, out, _componentDef, "6");
	out.w("</body>");
	out.w("</html>");
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
