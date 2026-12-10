// template.marko
_shells({ a: "a; ;<pre></pre>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_x = _filled_guard($scope0_reason, 0), $sg__input_x = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "xd", input.x, !$sg__input_x);
	const fn = _bind_resume(() => input.x, "a0", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1", 1, $fg__input_x);
	_scope($scope0_id, {
		d: input.x,
		e: fn
	}) || $fg__input_x && _patch_write($scope0_id, "xe", fn, !$sg__input_x);
}, 1);
