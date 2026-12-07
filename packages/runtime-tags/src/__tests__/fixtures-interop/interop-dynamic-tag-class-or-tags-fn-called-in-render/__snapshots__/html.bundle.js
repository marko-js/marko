// components/tags-inner.marko
var import_html = require_html();
var tags_inner_default = _template("e", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>keep</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "e0");
	_scope($scope0_id, { c: input });
});

// components/class-keeper.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
const _marko_componentType$1 = "b";
const _marko_template$1 = (0, import_html.t)(_marko_componentType$1);
_marko_template$1._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_dynamic_tag.default)(out, tags_inner_default, () => ({ "ref": input.getRef() }), null, null, null, _componentDef, "0");
}, {
	t: _marko_componentType$1,
	i: true
}, {});

// components/tags-child.marko
var tags_child_default = _template("d", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	_scope($scope0_id, { d: input.getRef });
});

// components/class-static.marko
const _marko_componentType = "c";
const _marko_template = (0, import_html.t)(_marko_componentType);
_marko_template._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	out.w("<span>class</span>");
}, { t: _marko_componentType }, {});

// template.marko
s("c", _marko_template);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	_dynamic_tag($scope0_id, "a", _marko_template, {}, 0, 0, 0);
	_html(`<div></div>${_el_mark($scope0_id, "b")}`);
	_dynamic_tag($scope0_id, "c", input.useClass ? _marko_template$1 : tags_child_default, { getRef: _resume_scoped(function() {
		return el;
	}, "a0", $scope0_id) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {});
}, 1);
