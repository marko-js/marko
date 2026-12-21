// components/class-b.marko
var import_html = require_html();
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
const _marko_componentType$1 = "__tests__/components/class-b.marko";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	(0, import_render_tag.default)(_marko_template, { "depth": depth }, out, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);

// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/tags/counter.marko", 0, { n: "1:6" });
});

// components/class-a.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "__tests__/components/class-a.marko";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_component = {};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	if (depth) {
		(0, import_render_tag.default)(_marko_template$1, { "depth": depth - 1 }, out, _componentDef, "0");
	}
	(0, import_dynamic_tag.default)(out, counter_default, null, null, null, null, _componentDef, "1");
}, {
	t: _marko_componentType,
	i: true,
	d: true
}, _marko_component);

// template.marko
s("__tests__/components/class-a.marko", _marko_template, "preserve");
s("__tests__/components/class-b.marko", _marko_template$1, "preserve");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const depth = 1;
	_dynamic_tag($scope0_id, "#text/0", _marko_template, { depth }, 0, 0, 0);
	_dynamic_tag($scope0_id, "#text/1", _marko_template$1, { depth: 0 }, 0, 0, 0);
}, 1);
