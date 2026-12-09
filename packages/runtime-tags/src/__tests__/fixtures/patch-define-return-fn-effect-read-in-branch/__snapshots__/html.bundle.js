// template.marko
_shells({
	a: "a;b%;<output id=out></output><!><!>",
	a7: "a7; 0&b b ;<p></p><button class=call>call</button><pre></pre>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_other = _server_guard($scope0_reason, 2), $sg__input_title = _server_guard($scope0_reason, 3), $fg__input_other2 = _filled_guard($scope0_reason, 2), $fg__input_title2 = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Make = { content: _content("a1", ({ title }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "xc", title, !_server_guard($scope2_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "a0", $scope2_id);
		_scope($scope2_id, { c: title });
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 3), $fg__input_title = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 2);
			const title = input.other;
			$fg__input_other && _patch_write($scope1_id, "xf", title, !$sg__input_other);
			_html(`<p></p>${_el_mark($scope1_id, "a")}`);
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0, $ui__input_title && 1);
			let fn = Make.content({ title: input.title });
			$fg__input_title && _patch_write($scope1_id, "xg", fn, !$sg__input_title);
			$ui__input_title && _var($scope1_id, "c", $childScope, "a2");
			_patch_child_end();
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "d")}<pre></pre>${_el_mark($scope1_id, "e")}`);
			_script($scope1_id, "a3", 1, $fg__input_title);
			_script($scope1_id, "a4", 1, $fg__input_other);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a6");
			_scope($scope1_id, {
				f: title,
				g: fn,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a7"], $scope0_reason, 1);
	$fg__input_other2 && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	$fg__input_title2 && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.other,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.title
	}) || ($fg__input_other2 && $ui__input_show && _patch_write($scope0_id, "xe", input.other, !$sg__input_other), $fg__input_title2 && $ui__input_show && _patch_write($scope0_id, "xf", input.title, !$sg__input_title));
}, 1);
