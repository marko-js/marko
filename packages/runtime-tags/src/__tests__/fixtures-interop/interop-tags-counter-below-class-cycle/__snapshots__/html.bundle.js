// components/class-b.marko
var import_html = require_html();
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
const _marko_componentType$1 = "c";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
_marko_template$1._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	(0, import_render_tag.default)(_marko_template, { "depth": depth }, out, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true
}, {});

// tags/counter.marko
var counter_default = _template("d", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	_scope($scope0_id, { c: n });
});

// components/class-a.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "b";
const _marko_template = (0, import_html.t)(_marko_componentType);
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	if (depth) (0, import_render_tag.default)(_marko_template$1, { "depth": depth - 1 }, out, _componentDef, "0");
	(0, import_dynamic_tag.default)(out, counter_default, null, null, null, null, _componentDef, "1");
}, {
	t: _marko_componentType,
	i: true
}, {});

// template.marko
s("b", _marko_template, "preserve");
s("c", _marko_template$1, "preserve");
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _marko_template, { depth: 1 }, 0, 0, 0);
	_dynamic_tag($scope0_id, "b", _marko_template$1, { depth: 0 }, 0, 0, 0);
}, 1);
