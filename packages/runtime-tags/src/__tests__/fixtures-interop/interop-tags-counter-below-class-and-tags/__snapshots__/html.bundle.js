// tags/plain.marko
var import_html = require_html();
var plain_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span>plain</span>");
});

// tags/counter.marko
var counter_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, { c: n });
});

// tags/shell.marko
var shell_default = _template("e", (input) => {
	_scope_reason();
	_scope_id();
	_html("<section>");
	counter_default({});
	_html("</section>");
});

// components/class-wrap.marko
var import_escape_xml = require_escape_xml();
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "b";
const _marko_template = (0, import_html.t)(_marko_componentType);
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
	i: true
}, {});

// template.marko
s("b", _marko_template, "preserve");
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<b>${_text_mark($scope0_id, "b", n)}</b>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "c", _marko_template, {}, 0, 0, 0);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: n });
}, 1);
