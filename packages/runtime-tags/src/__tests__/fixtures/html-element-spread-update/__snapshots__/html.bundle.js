// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const attrs = {
		"data-count": count,
		onClick: _resume_scoped(function() {
			count++;
		}, "a0", $scope0_id)
	};
	_html(`<html${_attrs(attrs, "a", $scope0_id, "html")}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "b", count)}</button>`), _trailers("</body></html>");
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		c: count,
		a: _document_element
	});
}, 1);
