// template.marko
_shells({ a: "a; ;<pre></pre>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_flag__OR__input_x__OR__input_y = _filled_guard($scope0_reason, 1), $fg__input_flag = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 3), $fg__input_y = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 3));
	$fg__input_y && _patch_write($scope0_id, "xf", input.y, !_server_guard($scope0_reason, 4));
	const fn = input.flag ? _bind_resume(() => "a:" + input.x, "a0", $scope0_id) : _bind_resume(() => "b:" + input.y, "a1", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a2", 1, $fg__input_flag__OR__input_x__OR__input_y);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "a3", (($fg__input_flag ? " d" : "") + ($fg__input_x ? " e" : "") + ($fg__input_y ? " f" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 1) && input.flag,
		e: input.x,
		f: input.y,
		h: fn
	}) || ($fg__input_flag && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.flag, !_server_guard($scope0_reason, 2)), $fg__input_flag__OR__input_x__OR__input_y && _patch_write($scope0_id, "xh", fn, !_server_guard($scope0_reason, 1)));
}, 1);
