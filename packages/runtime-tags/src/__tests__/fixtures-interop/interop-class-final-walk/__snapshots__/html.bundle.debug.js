// components/counter.marko
var counter_default = _template("__tests__/components/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/components/counter.marko_0");
	_scope($scope0_id, { count }, "__tests__/components/counter.marko", 0, { count: "2:6" });
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
var import_renderer = /* @__PURE__ */ __toESM(require_renderer());
const _marko_componentType = "__tests__/template.marko";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_component = {};
_marko_template._ = (0, import_renderer.default)(function(input, out, _componentDef, _component, state, $global) {
	(0, import_dynamic_tag.default)(out, counter_default, null, null, null, null, _componentDef, "0");
	const tail = out.beginAsync({ last: true });
	out.onLast(() => {
		resolveAfter("tail", 2).then((value) => tail.end(value));
	});
}, {
	t: _marko_componentType,
	i: true,
	d: true
}, _marko_component);
