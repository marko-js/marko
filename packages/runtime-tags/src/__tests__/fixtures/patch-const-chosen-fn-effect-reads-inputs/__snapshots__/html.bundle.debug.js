// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<pre></pre>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_flag__OR__input_x__OR__input_y = _filled_guard($scope0_reason, 1), $fg__input_flag = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 3), $fg__input_y = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 3));
	$fg__input_y && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 4));
	const fn = input.flag ? _bind_resume(() => "a:" + input.x, "__tests__/template.marko/fn/$fn#0", $scope0_id) : _bind_resume(() => "b:" + input.y, "__tests__/template.marko/fn/$fn2#1", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/fn#2", 1, $fg__input_flag__OR__input_x__OR__input_y);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_flag+input_x+input_y#3", (($fg__input_flag ? " input_flag" : "") + ($fg__input_x ? " input_x" : "") + ($fg__input_y ? " input_y" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_flag: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 1) && input.flag,
		input_x: input.x,
		input_y: input.y,
		fn
	}, "__tests__/template.marko", 0, {
		input_flag: ["input.flag"],
		input_x: ["input.x"],
		input_y: ["input.y"],
		fn: "1:8"
	}) || ($fg__input_flag && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 2)), $fg__input_flag__OR__input_x__OR__input_y && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope0_reason, 1)));
}, 1);
