// template.marko
_shells({
	a1: "a1 a6!a3;b%b ;<!><!><button>flip</button>",
	a: "a;b%;<!><!><!>",
	a2: [[[["Pa", "a1"]]], ";b%;<!><!><!>"],
	a0: "a0 a7;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.start, (start) => {
				const $scope2_id = _scope_id();
				let flip = start;
				const one = "one";
				const two = "two";
				const pick = flip ? two : one;
				_if(() => {
					{
						const $scope3_id = _scope_id();
						_html(`<b>${_text_mark($scope3_id, "a", pick)}</b>`);
						_scope($scope3_id, { _: _scope_with_id($scope2_id) });
						return 0;
					}
				}, $scope2_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
				_html(`<button>flip</button>${_el_mark($scope2_id, "b")}`);
				_script($scope2_id, "a3");
				_patch_write($scope2_id, "wf", one, 1);
				_patch_write($scope2_id, "wg", two, 1);
				!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wf", on);
				_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "a4", flip);
				_scope($scope2_id, {
					f: one,
					g: two
				});
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "wf", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		f: $ui__input_show && on
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 2));
}, 1);
