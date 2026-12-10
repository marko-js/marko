// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !a2;b%b ;<!><!><button>flip</button>",
	a0: "a0 a8;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $sg__input_a = _server_guard($scope0_reason, 3), $fg__input_o = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_b = _filled_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			let obj = input.o;
			const m = obj.k + input.b;
			const a = input.a + "";
			$fg__input_a && _patch_write($scope1_id, "xg", a, !$sg__input_a);
			const out = m + a;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "a", out)}</b>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a2");
			_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "wd", obj.k, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wh", on);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a4");
			_patch_render($scope1_id, "a5", _filled_guard($scope0_reason, 2) && "^f");
			_patch_render($scope1_id, "a6", $fg__input_a && "g");
			_scope($scope1_id, {
				d: _write_if($scope0_reason, 2) && obj.k,
				f: _write_if($scope0_reason, 3) && m,
				g: a,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "wh", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a3", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "a7", "f");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "a4", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.o,
		f: input.b,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a,
		h: $ui__input_show && on
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 2)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "xg", input.a, !$sg__input_a));
}, 1);
