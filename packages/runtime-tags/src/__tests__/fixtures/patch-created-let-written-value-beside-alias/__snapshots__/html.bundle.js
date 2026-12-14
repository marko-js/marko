// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !a2;b%b ;<!><!><button>flip</button>",
	a0: "a0 a7 a8;D lD ;<b> </b><i> </i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let flip = input.start;
			let other = input.o;
			const x = flip ? "X" : "x";
			const Y = x + other;
			const Z = x + flip;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "a", Y)}</b><i>${_text_mark($scope2_id, "b", Z)}</i>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a2");
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wg", on);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a4");
			_filled_guard($scope0_reason, 2) && _patch_let($scope1_id, "a5", flip);
			_filled_guard($scope0_reason, 3) && _patch_let($scope1_id, "a6", other);
			_scope($scope1_id, {
				d: other,
				e: x,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "wg", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a3", "e");
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a4", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		g: $ui__input_show && on
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 2)), $fg__input_o && $ui__input_show && _patch_write($scope0_id, "xf", input.o, !_server_guard($scope0_reason, 3)));
}, 1);
