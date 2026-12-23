// components/page-head.marko
var import_escape_xml = require_escape_xml();
var import_html = require_html();
var import_load_tag = require_load_tag();
const _marko_componentType$2 = "__tests__/components/page-head.marko";
const _marko_template$2 = import_html.t(_marko_componentType$2);
const _marko_component$2 = {};
_marko_template$2._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<head>");
	out.w("<title>");
	out.w("Component head");
	out.w("</title>");
	(0, import_load_tag.flushHead)(out);
	out.w("</head>");
}, {
	t: _marko_componentType$2,
	i: true,
	d: true
}, _marko_component$2);

// components/page-document.marko
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_init_components_tag = /* @__PURE__ */ __toESM(require_init_components_tag());
var import_reorderer_renderer = /* @__PURE__ */ __toESM(require_reorderer_renderer());
var import_preferred_script_location_tag = /* @__PURE__ */ __toESM(require_preferred_script_location_tag());
const _marko_componentType$1 = "__tests__/components/page-document.marko";
const _marko_template$1 = import_html.t(_marko_componentType$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<html>");
	(0, import_render_tag.default)(_marko_template$2, {}, out, _componentDef, "1");
	(0, import_load_tag.flushHead)(out);
	out.w("<body>");
	(0, import_dynamic_tag.default)(out, input.renderBody, null, null, null, null, _componentDef, "3");
	(0, import_render_tag.default)(import_init_components_tag.default, {}, out, _componentDef, "4");
	(0, import_render_tag.default)(import_reorderer_renderer.default, {}, out, _componentDef, "5");
	(0, import_render_tag.default)(import_preferred_script_location_tag.default, {}, out, _componentDef, "6");
	out.w("</body>");
	out.w("</html>");
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);

// template.marko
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
	(0, import_render_tag.default)(_marko_template$1, { "renderBody": (out) => {
		out.w("<button>");
		out.w((0, import_escape_xml.x)(state.count));
		out.w("</button>");
	} }, out, _componentDef, "0");
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
