// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let theme = "light";
	_html(`<html${_attr_class(theme)}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "c", theme)}</button>${_el_mark($scope0_id, "b")}`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, { a: _document_element });
}, 1);
