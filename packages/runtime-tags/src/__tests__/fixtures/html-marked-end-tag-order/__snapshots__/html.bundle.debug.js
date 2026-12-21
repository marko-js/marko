// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<html${_attr("lang", input.lang)}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"#html/0": _write_if($scope0_reason, 0) && _document_element
	}, "__tests__/template.marko", 0, { n: "6:10" });
}, 1);
