// template.marko
_shells({ a: "a; ;<input type=checkbox>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_checked__OR__input_v = _unfilled_if($scope0_reason, 0), $fg__input_checked = _filled_guard($scope0_reason, 1), $fg__input_v = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checkedValue($scope0_id, "a", input.checked, 0, input.v, 1, $scope0_reason, 0)} type=checkbox>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a0", (($fg__input_checked ? " d" : "") + ($fg__input_v ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_checked__OR__input_v && input.checked,
		e: _write_if($scope0_reason, 1) && $ui__input_checked__OR__input_v && input.v
	}) || ($fg__input_checked && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.checked, !_server_guard($scope0_reason, 1)), $fg__input_v && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.v, !_server_guard($scope0_reason, 2)));
}, 1);
