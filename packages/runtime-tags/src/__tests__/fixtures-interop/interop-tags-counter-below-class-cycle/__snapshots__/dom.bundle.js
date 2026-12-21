// components/class-b.marko
var import_vdom = require_vdom();
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType$1 = "c";
const _marko_template$1 = import_vdom.t(_marko_componentType$1);
(0, import_registry.r)(_marko_componentType$1, () => _marko_template$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	(0, import_render_tag.default)(_marko_template, { "depth": depth }, out, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true
}, _marko_component$1);
_marko_template$1.Component = (0, import_defineComponent.default)(_marko_component$1, _marko_template$1._);

// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $n = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var counter_default = /*@__PURE__*/ _template("d", $template, $walks, $setup);

// components/class-a.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "b";
const _marko_template = import_vdom.t(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const depth = input.depth;
	if (depth) (0, import_render_tag.default)(_marko_template$1, { "depth": depth - 1 }, out, _componentDef, "0");
	(0, import_dynamic_tag.default)(out, counter_default, null, null, null, null, _componentDef, "1");
}, {
	t: _marko_componentType,
	i: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var v_template_marko_hydrate_5_default = () => {};
