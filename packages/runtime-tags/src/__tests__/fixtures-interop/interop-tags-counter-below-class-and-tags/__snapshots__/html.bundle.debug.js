// tags/plain.marko
var import_html = require_html();
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>plain</span>");
});

// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/tags/counter.marko", 0, { n: "1:6" });
});

// tags/shell.marko
var shell_default = _template("__tests__/tags/shell.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	counter_default({});
	_html("</section>");
});

// components/class-wrap.marko
var import_escape_xml = require_escape_xml();
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "__tests__/components/class-wrap.marko";
const _marko_template = (0, import_html.t)(_marko_componentType);
const _marko_component = {};
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const label = "x";
	out.w("<div>");
	{
		out.w((0, import_escape_xml.x)(label));
		const _tagName = input.plain ? plain_default : shell_default;
		(0, import_dynamic_tag.default)(out, _tagName, null, null, null, null, _componentDef, "1");
	}
	out.w("</div>");
}, {
	t: _marko_componentType,
	i: true,
	d: true
}, _marko_component);

// template.marko
s("__tests__/components/class-wrap.marko", _marko_template, "preserve");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<b>${_text_mark($scope0_id, "#text/1", n)}</b>${_el_mark($scope0_id, "#b/0")}`);
	_dynamic_tag($scope0_id, "#text/2", _marko_template, {}, 0, 0, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
