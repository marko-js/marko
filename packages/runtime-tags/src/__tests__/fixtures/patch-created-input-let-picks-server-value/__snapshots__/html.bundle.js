// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !a2;b%b ;<!><!><button>flip</button>",
	a0: "a0 a8;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $sg__input_b = _server_guard($scope0_reason, 5), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 4), $fg__input_b2 = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4), $fg__input_b = _filled_guard($scope0_reason, 5);
			let flip = input.start;
			const one = input.a;
			$fg__input_a && _patch_write($scope1_id, "xd", one, !$sg__input_a);
			const two = input.b;
			$fg__input_b && _patch_write($scope1_id, "xe", two, !$sg__input_b);
			const pick = flip ? two : one;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "a", pick)}</b>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a2");
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wh", on);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a4");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "a5");
			_patch_render($scope1_id, "a6", (($fg__input_a ? " d" : "") + ($fg__input_b ? " e" : "")).slice(1));
			_filled_guard($scope0_reason, 3) && _patch_let($scope1_id, "a7", flip);
			_scope($scope1_id, {
				c: _write_if($scope0_reason, 0) && flip,
				d: one,
				e: two,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "wh", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a3", "e");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "a4", "f");
	$fg__input_b2 && $cg__input_show && _patch_render($scope0_id, "a5", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.a,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.b,
		h: $ui__input_show && on
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 3)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !$sg__input_a), $fg__input_b2 && $ui__input_show && _patch_write($scope0_id, "xg", input.b, !$sg__input_b));
}, 1);
