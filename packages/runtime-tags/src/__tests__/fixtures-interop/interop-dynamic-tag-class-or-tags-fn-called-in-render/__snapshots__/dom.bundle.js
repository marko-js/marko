// components/tags-inner.marko
var import_vdom = require_vdom();
const $template = "<button>keep</button>";
const $walks = " b";
const $setup__script$1 = _script("e0", ($scope) => _on($scope.a, "click", function() {
	$scope.c.ref().textContent = "kept";
}));
const $setup = $setup__script$1;
const $input = /*@__PURE__*/ _const(2);
var tags_inner_default = /*@__PURE__*/ _template("e", $template, " b", $setup, $input);

// components/class-keeper.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType$1 = "b";
const _marko_template$1 = (0, import_vdom.t)(_marko_componentType$1);
(0, import_registry.r)(_marko_componentType$1, () => _marko_template$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_dynamic_tag.default)(out, tags_inner_default, () => ({ "ref": input.getRef() }), null, null, null, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true
}, _marko_component$1);
_marko_template$1.Component = (0, import_defineComponent.default)(_marko_component$1, _marko_template$1._);

// components/tags-child.marko
const $setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));

// components/class-static.marko
var import_const_element = /* @__PURE__ */ __toESM(require_const_element());
const _marko_componentType = "c";
const _marko_template = (0, import_vdom.t)(_marko_componentType);
const _marko_node = (0, import_const_element.default)("span", null, 1).t("class");
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	out.n(_marko_node, _component);
}, { t: _marko_componentType }, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// template.marko
const $el_getter = _el_resume("a1", 1);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed.a0 = $getRef;

// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init$1();

// v:template.marko.hydrate-5.js
var import_components = require_components();
var v_template_marko_hydrate_5_default = () => (0, import_components.init)();
