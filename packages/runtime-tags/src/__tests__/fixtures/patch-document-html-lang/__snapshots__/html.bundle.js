// template.marko
_shells({ a: "a !a0;b E lE l D ;<!><html><head><title></title></head><body><h1> </h1><button> </button></body></html>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<!doctype html><html${_attr("lang", input.lang, $scope0_id, "a", $scope0_reason, 0)}><head><title>${_escape(input.title, $scope0_id, "mb", $scope0_reason, 1)}</title>${_el_mark($scope0_id, "b", $wg__input_title)}${_flush_head()}</head><body><h1>${_text_mark($scope0_id, "c", input.title, $wg__input_title, $scope0_reason, 1)}</h1><button>${_text_mark($scope0_id, "e", n)}</button>${_el_mark($scope0_id, "d")}`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		j: n,
		a: _write_if($scope0_reason, 0) && _document_element
	});
}, 1);
