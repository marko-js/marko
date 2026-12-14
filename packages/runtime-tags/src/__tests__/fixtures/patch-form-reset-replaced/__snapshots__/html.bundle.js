// template.marko
_shells({
	a: "a !;b%;<!><!><!>",
	a5: "a5 a8!a1;D b ;<form method=POST action=/one><input name=plain><input name=text></form>",
	a6: "a6 a9!a3;D b ;<form method=POST action=/two><input name=plain><input name=text></form>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_plain = _write_guard($scope0_reason, 2), $cg__input_plain = _client_guard($scope0_reason, 2), $wi__input_step = _write_if($scope0_reason, 1), $ui__input_step = _unfilled_if($scope0_reason, 1), $fg__input_plain = _filled_guard($scope0_reason, 2), $cg__input_step = _client_guard($scope0_reason, 1), $wg__input_step = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let text = input.text;
	const $valueChange = _resume_scoped((_new_text) => text = _new_text, "a0", $scope0_id);
	_if(() => {
		if (input.step === 1) {
			const $scope1_id = _scope_id();
			_html(`<form method=POST action=/one><input${_attr_input_value($scope1_id, "a", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope1_id, "a", $wg__input_plain)}<input${_attr_input_value($scope1_id, "b", text, $valueChange)} name=text>${_el_mark($scope1_id, "b")}</form>`);
			_script($scope1_id, "a1");
			$cg__input_plain && _patch_render($scope1_id, "a2");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/two><input${_attr_input_value($scope2_id, "a", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope2_id, "a", $wg__input_plain)}<input${_attr_input_value($scope2_id, "b", text, $valueChange)} name=text>${_el_mark($scope2_id, "b")}</form>`);
			_script($scope2_id, "a3");
			$cg__input_plain && _patch_render($scope2_id, "a4");
			_scope($scope2_id, { _: _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, $wg__input_step, 1, 0, 0, ["a5", "a6"], $scope0_reason, 1);
	_patch_write($scope0_id, "wh", $valueChange, 1);
	$fg__input_plain && $cg__input_step && _patch_render($scope0_id, "a2", "f");
	$fg__input_plain && $cg__input_step && _patch_render($scope0_id, "a4", "f");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", text);
	_scope($scope0_id, {
		f: $wi__input_step && ($ui__input_step || _unfilled_if($scope0_reason, 2)) && input.plain,
		g: $wi__input_step && text,
		h: $valueChange
	}) || $fg__input_plain && $ui__input_step && _patch_write($scope0_id, "xf", input.plain, !_server_guard($scope0_reason, 2));
	$wg__input_step || _resume_branch($scope0_id);
}, 1);
