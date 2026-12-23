// template.marko
var import_vdom = require_vdom();
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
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
	out.be("html", null, "0", _component, null, 0);
	out.e("head", null, "1", _component, 0, 0);
	out.be("body", null, "2", _component, null, 0);
	out.be("button", null, "3", _component, null, 0, { "onclick": _componentDef.d("click", "increment", false) });
	out.t(state.count, _component);
	out.ee();
	out.ee();
	out.ee();
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);
