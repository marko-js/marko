// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<html><head><title>t</title>${_flush_head()}</head><body${_attr("data-count", count)}><button>${_text_mark($scope0_id, "#text/1", count)}</button>`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		count,
		"#body/0": _document_body
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
