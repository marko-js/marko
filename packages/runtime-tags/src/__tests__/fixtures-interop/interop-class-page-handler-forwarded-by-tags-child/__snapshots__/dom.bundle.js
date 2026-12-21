// tags/counter.marko
var import_vdom = require_vdom();
const $template$1 = "<button>click</button>";
const $input_foo__script = _script("b0", ($scope) => _on($scope.a, "click", $scope.d));
const $input_foo$1 = /*@__PURE__*/ _const(3, $input_foo__script);

// tags/shell.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $input_foo = ($scope, input_foo) => $input_foo$1($scope.a, input_foo);
const $input = ($scope, input) => $input_foo($scope, input.foo);
var shell_default = /*@__PURE__*/ _template("c", $template, $walks, 0, $input);

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType = "a";
const _marko_template = import_vdom.t(_marko_componentType);
const _marko_class_fn = (_component) => function() {
	document.title = "ok";
};
(0, import_runtime_dom.f)("a/h0", _marko_class_fn);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const label = "x";
	out.be("div", null, "0", _component, null, 0);
	out.t(label, _component);
	out.ee();
	(0, import_dynamic_tag.default)(out, shell_default, () => ({ "foo": _marko_class_fn(_component) }), null, null, null, _componentDef, "1");
}, {
	t: _marko_componentType,
	i: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var v_template_marko_hydrate_5_default = () => {};
