// v:template.marko.hydrate-6.js
var v_template_marko_hydrate_6_default = ($_) => init();

// v:template.marko.hydrate-5.js
var import_components = require_components();
var v_template_marko_hydrate_5_default = () => (0, import_components.init)();

// components/tags-inner.marko
var import_vdom = require_vdom();
const $template$2 = "<button>keep</button>";
const $walks$2 = " b";
const $setup__script$1 = _script("__tests__/components/tags-inner.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input.ref().textContent = "kept";
}));
const $setup$2 = $setup__script$1;
const $input$2 = /*@__PURE__*/ _const("input");
var tags_inner_default = /*@__PURE__*/ _template("__tests__/components/tags-inner.marko", $template$2, " b", $setup$2, $input$2);

// components/class-keeper.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType$1 = "__tests__/components/class-keeper.marko";
const _marko_template$1 = (0, import_vdom.t)(_marko_componentType$1);
(0, import_registry.r)(_marko_componentType$1, () => _marko_template$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_dynamic_tag.default)(out, tags_inner_default, () => ({ "ref": input.getRef() }), null, null, null, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);
_marko_template$1.Component = (0, import_defineComponent.default)(_marko_component$1, _marko_template$1._);

// components/tags-child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/components/tags-child.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.getRef();
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $getRef$1($scope, input.getRef);
const $getRef$1 = /*@__PURE__*/ _const("getRef");
var tags_child_default = /*@__PURE__*/ _template("__tests__/components/tags-child.marko", $template$1, " b", $setup$1, $input$1);

// components/class-static.marko
const _marko_componentType = "__tests__/components/class-static.marko";
const _marko_template = (0, import_vdom.t)(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	out.be("span", null, "0", _component, null, 0);
	out.t("class", _component);
	out.ee();
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);

// template.marko
const $template = "<!><!><div></div><!><!>";
const $walks = "b%b b%c";
const $el_getter = _el_resume("__tests__/template.marko_0_#div#1", "#div/1");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
function $setup($scope) {
	$dynamicTag($scope, _marko_template);
}
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $input_useClass = ($scope, input_useClass) => $dynamicTag2($scope, input_useClass ? _marko_template$1 : tags_child_default, ($_) => ({ getRef: $getRef($scope) }));
const $input = ($scope, input) => $input_useClass($scope, input.useClass);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko_0/getRef"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
