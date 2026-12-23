// components/page-head.marko
var import_vdom = require_vdom();
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType$2 = "__tests__/components/page-head.marko";
const _marko_template$2 = import_vdom.t(_marko_componentType$2);
(0, import_registry.r)(_marko_componentType$2, () => _marko_template$2);
const _marko_component$2 = {};
_marko_template$2._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	out.be("head", null, "0", _component, null, 0);
	out.be("title", null, "1", _component, null, 0);
	out.t("Component head", _component);
	out.ee();
	out.ee();
}, {
	t: _marko_componentType$2,
	i: true,
	d: true
}, _marko_component$2);
_marko_template$2.Component = (0, import_defineComponent.default)(_marko_component$2, _marko_template$2._);

// components/page-document.marko
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType$1 = "__tests__/components/page-document.marko";
const _marko_template$1 = import_vdom.t(_marko_componentType$1);
(0, import_registry.r)(_marko_componentType$1, () => _marko_template$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	out.be("html", null, "0", _component, null, 0);
	(0, import_render_tag.default)(_marko_template$2, {}, out, _componentDef, "1");
	out.be("body", null, "2", _component, null, 0);
	(0, import_dynamic_tag.default)(out, input.renderBody, null, null, null, null, _componentDef, "3");
	out.ee();
	out.ee();
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);
_marko_template$1.Component = (0, import_defineComponent.default)(_marko_component$1, _marko_template$1._);

// template.marko
const _marko_componentType = "__tests__/template.marko";
const _marko_template = import_vdom.t(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {
	onCreate() {
		this.state = { count: 0 };
	},
	increment() {
		this.state.count++;
	}
};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_render_tag.default)(_marko_template$1, { "renderBody": (out) => {
		out.be("button", null, "1", _component, null, 0, { "onclick": _componentDef.d("click", "increment", false) });
		out.t(state.count, _component);
		out.ee();
	} }, out, _componentDef, "0");
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);
