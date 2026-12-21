// components/class-counter.marko
var import_html = require_html();
var import_escape_xml = require_escape_xml();
const _marko_componentType$1 = "b";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w(`<button>${(0, import_escape_xml.x)(state.n)}</button>`);
}, { t: _marko_componentType$1 }, {
	onCreate() {
		this.state = { n: 0 };
	},
	bump() {
		this.state.n++;
	}
});

// tags/tags-layout.marko
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var tags_layout_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</main>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "a";
const _marko_template = (0, import_html.t)(_marko_componentType);
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const label = "Count";
	(0, import_dynamic_tag.default)(out, tags_layout_default, null, (out) => {
		out.w(`<h1>${(0, import_escape_xml.x)(label)}</h1>`);
		(0, import_render_tag.default)(_marko_template$1, {}, out, _componentDef, "2");
	}, null, null, _componentDef, "0");
}, {
	t: _marko_componentType,
	i: true
}, {});
