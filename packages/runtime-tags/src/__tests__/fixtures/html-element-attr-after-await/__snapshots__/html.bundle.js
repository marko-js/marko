// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $theme__closures = /* @__PURE__ */ new Set();
	let theme = "light";
	_html(`<html${_attr_class(theme)}><head><title>t</title>${_flush_head()}</head><body>`);
	_await($scope0_id, "b", resolveAfter("dark", 1), (label) => {
		const $scope1_id = _scope_id();
		_html(`<button>${_text_mark($scope1_id, "b", theme)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_subscribe($theme__closures, _scope($scope1_id, { d: label }), "a1");
	});
	_trailers("</body></html>");
	_scope($scope0_id, {
		d: $theme__closures,
		a: _document_element
	});
}, 1);
