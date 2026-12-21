// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $theme__closures = new Set();
	let theme = "light";
	_html(`<html${_attr_class(theme)}><head><title>t</title>${_flush_head()}</head><body>`);
	_await($scope0_id, "#text/1", resolveAfter("dark", 1), (label) => {
		const $scope1_id = _scope_id();
		_html(`<button>${_text_mark($scope1_id, "#text/1", theme)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_subscribe($theme__closures, _scope($scope1_id, { label }, "__tests__/template.marko", "8:6", { label: "8:12" }), "__tests__/template.marko/subscribe/theme#1");
	});
	_trailers("</body></html>");
	_scope($scope0_id, {
		"ClosureScopes:theme/3": $theme__closures,
		"#html/0": _document_element
	}, "__tests__/template.marko", 0);
}, 1);
