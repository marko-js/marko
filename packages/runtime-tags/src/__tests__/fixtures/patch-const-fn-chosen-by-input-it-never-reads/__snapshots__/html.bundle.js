// template.marko
_shells({ a: "a; ;<pre></pre>" });
function $fn2() {
	return "b";
}
_resume("a1", $fn2);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_y__OR__input_x = _filled_guard($scope0_reason, 0), $fg__input_y = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 2));
	const fn = input.y > 0 ? _bind_resume(() => "a:" + input.x, "a0", $scope0_id) : $fn2;
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a2", 1, $fg__input_y__OR__input_x);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a3", (($fg__input_y ? " d" : "") + ($fg__input_x ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.y,
		e: input.x,
		g: fn
	}) || ($fg__input_y && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.y, !_server_guard($scope0_reason, 1)), $fg__input_y__OR__input_x && _patch_write($scope0_id, "xg", fn, !_server_guard($scope0_reason, 0)));
}, 1);
