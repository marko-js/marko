// components/class-counter.marko
var import_html = require_html();
var import_escape_xml = require_escape_xml();
const _marko_componentType$1 = "__tests__/components/class-counter.marko";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
const _marko_component$1 = {
	onCreate() {
		this.state = { n: 0 };
	},
	bump() {
		this.state.n++;
	}
};
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<button>");
	out.w((0, import_escape_xml.x)(state.n));
	out.w("</button>");
}, {
	t: _marko_componentType$1,
	d: true
}, _marko_component$1);

// tags/tags-layout.marko
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var tags_layout_default = _template("__tests__/tags/tags-layout.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</main>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/tags-layout.marko", 0);
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "__tests__/template.marko";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_component = {};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const label = "Count";
	(0, import_dynamic_tag.default)(out, tags_layout_default, null, (out) => {
		out.w("<h1>");
		out.w((0, import_escape_xml.x)(label));
		out.w("</h1>");
		(0, import_render_tag.default)(_marko_template$1, {}, out, _componentDef, "2");
	}, null, null, _componentDef, "0");
}, {
	t: _marko_componentType,
	i: true,
	d: true
}, _marko_component);
