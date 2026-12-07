// components/tags-inner.marko
var import_html = require_html();
var tags_inner_default = _template("__tests__/components/tags-inner.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>keep</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/components/tags-inner.marko_0");
	_scope($scope0_id, { input }, "__tests__/components/tags-inner.marko", 0, { input: 0 });
});

// components/class-keeper.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
const _marko_componentType$1 = "__tests__/components/class-keeper.marko";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
const _marko_component$1 = {};
_marko_template$1._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_dynamic_tag.default)(out, tags_inner_default, () => ({ "ref": input.getRef() }), null, null, null, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true,
	d: true
}, _marko_component$1);

// components/tags-child.marko
var tags_child_default = _template("__tests__/components/tags-child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/components/tags-child.marko_0");
	_scope($scope0_id, { getRef: input.getRef }, "__tests__/components/tags-child.marko", 0, { getRef: "2:10" });
});

// components/class-static.marko
const _marko_componentType = "__tests__/components/class-static.marko";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_component = {};
_marko_template._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<span>");
	out.w("class");
	out.w("</span>");
}, {
	t: _marko_componentType,
	d: true
}, _marko_component);

// template.marko
s("__tests__/components/class-static.marko", _marko_template);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko_0_#div#1");
	_dynamic_tag($scope0_id, "#text/0", _marko_template, {}, 0, 0, 0);
	_html(`<div></div>${_el_mark($scope0_id, "#div/1")}`);
	_dynamic_tag($scope0_id, "#text/2", input.useClass ? _marko_template$1 : tags_child_default, { getRef: _resume_scoped(function() {
		return el;
	}, "__tests__/template.marko_0/getRef", $scope0_id) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
