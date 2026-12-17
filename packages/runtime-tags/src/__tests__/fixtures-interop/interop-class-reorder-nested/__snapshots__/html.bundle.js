// components/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { c: count });
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_attr_tag = require_attr_tag();
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
var import_render_tag = /* @__PURE__ */ __toESM(require_render_tag());
var import_escape_xml = require_escape_xml();
var import_init_components_tag = /* @__PURE__ */ __toESM(require_init_components_tag());
var import_renderer$1 = /* @__PURE__ */ __toESM(require_renderer$1());
const _marko_componentType = "a";
const _marko_template = (0, import_html.t)(_marko_componentType);
_marko_template._ = (0, import_renderer$1.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_render_tag.default)(import_renderer.default, (0, import_attr_tag.i)(() => {
		(0, import_attr_tag.a)("then", { "renderBody": (out) => {
			(0, import_render_tag.default)(import_renderer.default, (0, import_attr_tag.i)(() => {
				(0, import_attr_tag.a)("then", { "renderBody": (out) => {
					(0, import_dynamic_tag.default)(out, counter_default, null, null, null, null, _componentDef, "2");
				} });
			}, {
				"clientReorder": true,
				"_provider": Promise.resolve(2),
				"_name": "Promise.resolve(2)"
			}), out, _componentDef, "1");
		} });
	}, {
		"clientReorder": true,
		"_provider": Promise.resolve(1),
		"_name": "Promise.resolve(1)"
	}), out, _componentDef, "0");
	(0, import_render_tag.default)(import_renderer.default, (0, import_attr_tag.i)(() => {
		(0, import_attr_tag.a)("then", { "renderBody": (out, value) => {
			out.w((0, import_escape_xml.x)(value));
		} });
	}, {
		"_provider": resolveAfter("tail", 4),
		"_name": "resolveAfter(\"tail\", 4)"
	}), out, _componentDef, "3");
	(0, import_render_tag.default)(import_init_components_tag.default, {}, out, _componentDef, "4");
}, {
	t: _marko_componentType,
	i: true
}, {});
