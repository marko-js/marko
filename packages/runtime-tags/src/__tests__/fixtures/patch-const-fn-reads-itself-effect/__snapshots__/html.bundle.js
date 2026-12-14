// template.marko
_shells({ a: "a; ;<pre></pre>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_step = _filled_guard($scope0_reason, 0), $sg__input_step = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_step && _patch_write($scope0_id, "xd", input.step, !$sg__input_step);
	const fn = _bind_resume((n) => n > 0 ? fn(n - 1) + input.step : 0, "a0", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1", 1, $fg__input_step);
	_scope($scope0_id, {
		d: input.step,
		e: fn
	}) || $fg__input_step && _patch_write($scope0_id, "xe", fn, !$sg__input_step);
}, 1);
