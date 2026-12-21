// tags/plain.marko
var import_vdom = require_vdom();
const $template$2 = "<span>plain</span>";
const $walks$2 = "b";
var plain_default = /*@__PURE__*/ _template("d", $template$2, "b");

// tags/counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $n$1 = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $setup__script$1 = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$n$1($scope, +$scope.c + 1);
}));
function $setup$1($scope) {
	$n$1($scope, 0);
	$setup__script$1($scope);
}

// tags/shell.marko
const $template = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
function $setup($scope) {
	$setup$1($scope.a);
}
var shell_default = /*@__PURE__*/ _template("e", $template, $walks, $setup);

// components/class-wrap.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType = "b";
const _marko_template = import_vdom.t(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const label = "x";
	out.be("div", null, "0", _component, null, 0);
	{
		out.t(label, _component);
		const _tagName = input.plain ? plain_default : shell_default;
		(0, import_dynamic_tag.default)(out, _tagName, null, null, null, null, _componentDef, "1");
	}
	out.ee();
}, {
	t: _marko_componentType,
	i: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// template.marko
const $n = /*@__PURE__*/ _let(3, ($scope) => _text($scope.b, $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));

// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var v_template_marko_hydrate_5_default = () => {};
