// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_obj = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { a, b: $pattern_b } = input.obj;
	_html(`<div>${_text_mark($scope0_id, "#text/0", a, $wg__input_obj)} ${_text_mark($scope0_id, "#text/1", $pattern_b, $wg__input_obj * 2)}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
