// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let toggle = false;
	_html(`<html>${_flush_head()}<body${_attr("data-toggle", toggle)}><button>Toggle</button>${_el_mark($scope0_id, "#button/1")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		toggle,
		"#body/0": _document_body
	}, "__tests__/template.marko", 0, { toggle: "1:5" });
}, 1);
