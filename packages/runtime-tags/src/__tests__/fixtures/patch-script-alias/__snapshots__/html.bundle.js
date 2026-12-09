// template.marko
_shells({ a: "a;D ;<h1> </h1>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1), $fg__input_value = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const copy = input.value;
	_html(`<h1>${_text_mark($scope0_id, "a", input.title, $wg__input_title, $scope0_reason, 1)}</h1>`);
	_script($scope0_id, "a0", $wg__input_title, $fg__input_value);
	_scope($scope0_id, { f: copy }) || $fg__input_value && _patch_write($scope0_id, "xf", copy, !_server_guard($scope0_reason, 0));
}, 1);
