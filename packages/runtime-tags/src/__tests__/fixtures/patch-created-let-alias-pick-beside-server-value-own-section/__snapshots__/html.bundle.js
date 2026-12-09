// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: "a4 !a0;D l ;<b> </b><button>flip</button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_a = _server_guard($scope0_reason, 3), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			let obj = input.o;
			const m = obj.v ? obj.k : "x";
			const a = input.a + "";
			$fg__input_a && _patch_write($scope1_id, "xg", a, !$sg__input_a);
			const out = m + a;
			_html(`<b>${_text_mark($scope1_id, "a", out)}</b><button>flip</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0");
			_filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "wf", m, 1);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a2");
			_patch_render($scope1_id, "a3", $fg__input_a && "g");
			_scope($scope1_id, {
				f: _write_if($scope0_reason, 3) && m,
				g: a,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a1", "e");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "a2", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !$sg__input_a));
}, 1);
