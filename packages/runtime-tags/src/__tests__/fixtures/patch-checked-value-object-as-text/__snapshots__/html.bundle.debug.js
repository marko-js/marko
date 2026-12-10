// template.marko
const $template = "<input type=checkbox>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<input type=checkbox>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_checked__OR__input_v = _unfilled_if($scope0_reason, 0), $fg__input_checked = _filled_guard($scope0_reason, 1), $fg__input_v = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checkedValue($scope0_id, "#input/0", input.checked, 0, input.v, 1, $scope0_reason, 0)} type=checkbox>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_checked#3_input_v#4/setup", (($fg__input_checked ? " input_checked" : "") + ($fg__input_v ? " input_v" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_checked: _write_if($scope0_reason, 2) && $ui__input_checked__OR__input_v && input.checked,
		input_v: _write_if($scope0_reason, 1) && $ui__input_checked__OR__input_v && input.v
	}, "__tests__/template.marko", 0, {
		input_checked: ["input.checked"],
		input_v: ["input.v"]
	}) || ($fg__input_checked && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_checked", input.checked, !_server_guard($scope0_reason, 1)), $fg__input_v && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 2)));
}, 1);
