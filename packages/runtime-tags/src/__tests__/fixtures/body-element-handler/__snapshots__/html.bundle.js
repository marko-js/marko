// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<html><head><title>t</title>${_flush_head()}</head><body${_attr("data-count", count)}><button>${_text_mark($scope0_id, "b", count)}</button>`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: count,
		a: _document_body
	});
}, 1);
