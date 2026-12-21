// tags/tags-layout.marko
var import_vdom = require_vdom();
const $template = "<main><!></main>";
const $walks = " D%l";
const $setup = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $input_title = ($scope, input_title) => _attr($scope["#main/0"], "title", input_title);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = $dynamicTag;
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_content($scope, input.content);
};
var tags_layout_default = /*@__PURE__*/ _template("__tests__/tags/tags-layout.marko", $template, $walks, 0, $input);

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_registry = require_registry();
var import_defineComponent = /* @__PURE__ */ __toESM(require_defineComponent());
const _marko_componentType = "__tests__/template.marko";
const _marko_template = import_vdom.t(_marko_componentType);
(0, import_registry.r)(_marko_componentType, () => _marko_template);
const _marko_component = {};
_marko_template._ = (0, import_vdom.f)(function(input, out, _componentDef, _component, state, $global) {
	const title = "Hello";
	(0, import_dynamic_tag.default)(out, tags_layout_default, () => ({
		"title": title,
		"onClose": function() {}
	}), (out) => {
		out.be("p", null, "1", _component, null, 0);
		out.t(title, _component);
		out.ee();
	}, null, null, _componentDef, "0");
}, {
	t: _marko_componentType,
	i: true,
	d: true
}, _marko_component);
_marko_template.Component = (0, import_defineComponent.default)(_marko_component, _marko_template._);
