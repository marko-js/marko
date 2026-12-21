// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var v_template_marko_hydrate_5_default = () => {};

// components/class-b.marko
var import_vdom = require_vdom();
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType$1 = "__tests__/components/class-b.marko";
const _marko_template$1 = import_vdom.t(_marko_componentType$1);
(0, import_registry.r)(_marko_componentType$1, () => _marko_template$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	(0, import_render_tag.default)(_marko_template, { "depth": depth }, out, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);
_marko_template$1.Component = (0, import_defineComponent.default)(_marko_component$1, _marko_template$1._);

// tags/counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $n = /*@__PURE__*/ _let("n/2", ($scope) => _text($scope["#text/1"], $scope.n));
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$1($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, $setup$1);

// components/class-a.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "__tests__/components/class-a.marko";
const _marko_template = import_vdom.t(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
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
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/1");
function $setup($scope) {
	$dynamicTag($scope, _marko_template, ($_) => ({ depth: 1 }));
	$dynamicTag2($scope, _marko_template$1, ($_) => ({ depth: 0 }));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
