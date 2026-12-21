// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const attrs = {
		"data-count": count,
		onClick: _resume_scoped(function() {
			count++;
		}, "__tests__/template.marko/fn/$attrs#0", $scope0_id)
	};
	_html(`<html${_attrs(attrs, "#html/0", $scope0_id, "html")}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "#text/1", count)}</button>`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect/attrs#1");
	_scope($scope0_id, {
		count,
		"#html/0": _document_element
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		"EventAttributes:#html/0": ["...attrs", "3:10"]
	});
}, 1);
