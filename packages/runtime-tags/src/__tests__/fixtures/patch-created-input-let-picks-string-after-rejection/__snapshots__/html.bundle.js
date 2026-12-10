// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a2: "a2;D ;<i> </i>",
	a3: "a3;D ;<u> </u>",
	a4: "a4 a9!a6;b%b ;<!><!><button>flip</button>",
	a5: "a5 a10;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_start = _write_guard($scope0_reason, 0), $cg__input_start = _client_guard($scope0_reason, 0), $wi__input_start = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__PICK_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", input.start, $wg__input_start, $scope0_reason, 0)}</i>`);
			$cg__input_start && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: $wi__input_start && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "a", input.start, $wg__input_start, $scope0_reason, 0)}</u>`);
			$cg__input_start && _patch_render($scope2_id, "a1");
			_scope($scope2_id, { _: $wi__input_start && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a2", "a3"], 0, 0);
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			let flip = input.start;
			const one = "one";
			const two = "two";
			const pick = flip ? two : one;
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", pick)}</b>`);
					_scope($scope4_id, { _: _scope_with_id($scope3_id) });
					return 0;
				}
			}, $scope3_id, "a", 1, 0, 1, 0, 0, ["a5"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope3_id, "b")}`);
			_script($scope3_id, "a6");
			_patch_write($scope3_id, "wd", one, 1);
			_patch_write($scope3_id, "we", two, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wg", on);
			$cg__input_start && _patch_render($scope3_id, "a7");
			_filled_guard($scope0_reason, 0) && _patch_let($scope3_id, "a8", flip);
			_scope($scope3_id, {
				d: one,
				e: two,
				_: $wi__input_start && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "wg", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a7", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 0)) && input.start,
		g: $ui__input_show && on
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 0));
}, 1);
