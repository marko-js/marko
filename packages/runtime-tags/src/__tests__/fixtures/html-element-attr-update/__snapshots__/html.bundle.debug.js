// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let theme = "light";
	_html(`<html${_attr_class(theme)}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "#text/2", theme)}</button>${_el_mark($scope0_id, "#button/1")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "#html/0": _document_element }, "__tests__/template.marko", 0);
}, 1);
