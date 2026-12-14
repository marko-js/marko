// template.marko
_shells({
	a: "a !a6; D l%;<button class=inc> </button><!><!>",
	a5: "a5 !a2; b ;<input class=b><input type=checkbox class=c>"
});
function $checkedChange(next) {
	console.log(next);
}
function $valueChange(next) {
	console.log(next);
}
_resume("a1", $checkedChange);
_resume("a0", $valueChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_flag = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<input${_attr_input_value($scope1_id, "a", input.value, $valueChange, 3, $scope0_reason, 2)} class=b>${_el_mark($scope1_id, "a")}<input${_attr_input_checked($scope1_id, "b", input.flag, $checkedChange, 3, $scope0_reason, 3)} type=checkbox class=c>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a4");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a5"], $scope0_reason, 1);
	_script($scope0_id, "a6");
	$fg__input_value && $cg__input_show && _patch_render($scope0_id, "a3", "g");
	$fg__input_flag && $cg__input_show && _patch_render($scope0_id, "a4", "h");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.value,
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.flag,
		i: n
	}) || ($fg__input_value && $ui__input_show && _patch_write($scope0_id, "xg", input.value, !_server_guard($scope0_reason, 2)), $fg__input_flag && $ui__input_show && _patch_write($scope0_id, "xh", input.flag, !_server_guard($scope0_reason, 3)));
}, 1);
