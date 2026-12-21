// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var v_template_marko_hydrate_5_default = () => {};

// tags/plain.marko
var import_vdom = require_vdom();
const $template$3 = "<span>plain</span>";
const $walks$3 = "b";
const $setup$3 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$3, "b");

// tags/counter.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
const $n$1 = /*@__PURE__*/ _let("n/2", ($scope) => _text($scope["#text/1"], $scope.n));
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n$1($scope, +$scope.n + 1);
}));
function $setup$2($scope) {
	$n$1($scope, 0);
	$setup__script$1($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, $setup$2);

// tags/shell.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$2);
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
var shell_default = /*@__PURE__*/ _template("__tests__/tags/shell.marko", $template$1, $walks$1, $setup$1);

// components/class-wrap.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType = "__tests__/components/class-wrap.marko";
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
	i: true,
	d: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// template.marko
const $template = "<b> </b><!><!>";
const $walks = " D l%c";
const $n = /*@__PURE__*/ _let("n/3", ($scope) => _text($scope["#text/1"], $scope.n));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#b/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$dynamicTag($scope, _marko_template);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
