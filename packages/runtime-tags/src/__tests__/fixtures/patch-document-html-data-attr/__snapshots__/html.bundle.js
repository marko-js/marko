// template.marko
_shells({ a: "a !a0;b DbD D ;<!><html><head><title>t</title></head><body><button> </button></body></html>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<!doctype html>${_flush_head()}<html${_attr_class(input.theme, $scope0_id, "a", $scope0_reason, 0)}${_attr("data-page", input.page, $scope0_id, "a", $scope0_reason, 1)}${_attr("data-n", n)}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		h: n,
		a: _document_element
	});
}, 1);
