// tags/counter.marko
var import_escape_xml = require_escape_xml();
var import_html = require_html();
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>click</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.foo });
});

// tags/shell.marko
var shell_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	counter_default({ foo: input.foo });
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "a";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_class_fn = (_component) => function() {
	document.title = "ok";
};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	out.w(`<div>${(0, import_escape_xml.x)("x")}</div>`);
	(0, import_dynamic_tag.default)(out, shell_default, () => ({ "foo": (0, import_runtime_html.f)("a/h0", _marko_class_fn(_component), _component, out) }), null, null, null, _componentDef, "1");
}, {
	t: _marko_componentType,
	i: true
}, {});
