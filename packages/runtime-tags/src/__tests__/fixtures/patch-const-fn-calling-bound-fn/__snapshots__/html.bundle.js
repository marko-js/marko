// template.marko
_shells({ a: "a; ;<pre></pre>" });
function $fn2() {
	return "b";
}
function $format2(v) {
	return "q" + v;
}
_resume("a3", $fn2);
_resume("a1", $format2);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_k__OR__input_w__OR__input_on__OR__input_x = _filled_guard($scope0_reason, 2), $fg__input_k = _filled_guard($scope0_reason, 3), $fg__input_w = _filled_guard($scope0_reason, 4), $fg__input_on = _filled_guard($scope0_reason, 5), $fg__input_x = _filled_guard($scope0_reason, 6), $fg__input_k__OR__input_w = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_w && _patch_write($scope0_id, "xe", input.w, !_server_guard($scope0_reason, 4));
	$fg__input_x && _patch_write($scope0_id, "xh", input.x, !_server_guard($scope0_reason, 6));
	const format = input.k > 0 ? _bind_resume((v) => "p" + v + input.w, "a0", $scope0_id) : $format2;
	$fg__input_k__OR__input_w && _patch_write($scope0_id, "xi", format, !_server_guard($scope0_reason, 0));
	const fn = input.on ? _bind_resume(() => "a:" + format(input.x), "a2", $scope0_id) : $fn2;
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a4", 1, $fg__input_k__OR__input_w__OR__input_on__OR__input_x);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "a5", (($fg__input_k ? " d" : "") + ($fg__input_w ? " e" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "a6", (($fg__input_on ? " g" : "") + ($fg__input_x ? " h" : "") + ($fg__input_k__OR__input_w ? " i" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 0) && input.k,
		e: input.w,
		g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && input.on,
		h: input.x,
		i: format,
		k: fn
	}) || ($fg__input_k && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xd", input.k, !_server_guard($scope0_reason, 3)), $fg__input_on && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.on, !_server_guard($scope0_reason, 5)), $fg__input_k__OR__input_w__OR__input_on__OR__input_x && _patch_write($scope0_id, "xk", fn, !_server_guard($scope0_reason, 2)));
}, 1);
