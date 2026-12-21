// tags/tags-layout.marko
var import_escape_xml = require_escape_xml();
var import_html = require_html();
var tags_layout_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main${_attr("title", input.title)}>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 0, 0, _write_guard($scope0_reason, 2));
	_html(`</main>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var import_dynamic_tag = /* @__PURE__ */ __toESM(require_dynamic_tag());
const _marko_componentType = "a";
const _marko_template = (0, import_html.t)(_marko_componentType);
_marko_template._ = (0, import_html.f)(function(input, out, _componentDef, _component, state, $global) {
	const title = "Hello";
	(0, import_dynamic_tag.default)(out, tags_layout_default, () => ({
		"title": title,
		"onClose": function() {}
	}), (out) => {
		out.w(`<p>${(0, import_escape_xml.x)(title)}</p>`);
	}, null, null, _componentDef, "0");
}, {
	t: _marko_componentType,
	i: true
}, {});
