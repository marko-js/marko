// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a2: "a2;D ;<i> </i>",
	a3: "a3;D ;<u> </u>",
	a4: "a4 !a6;b%b ;<!><!><button>flip</button>",
	a5: "a5 a10;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $cg__input_a = _client_guard($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 1), $fg__input_a2 = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_o = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__ALIAS_PICK_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", input.a, $wg__input_a, $scope0_reason, 1)}</i>`);
			$cg__input_a && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: $wi__input_a && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "a", input.a, $wg__input_a, $scope0_reason, 1)}</u>`);
			$cg__input_a && _patch_render($scope2_id, "a1");
			_scope($scope2_id, { _: $wi__input_a && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a2", "a3"], 0, 0);
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 1);
			let obj = input.o;
			const m = obj.v ? obj.k : "x";
			const a = input.a + "";
			$fg__input_a && _patch_write($scope3_id, "xg", a, !$sg__input_a);
			const out = m + a;
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", out)}</b>`);
					_scope($scope4_id, { _: _scope_with_id($scope3_id) });
					return 0;
				}
			}, $scope3_id, "a", 1, 0, 1, 0, 0, ["a5"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope3_id, "b")}`);
			_script($scope3_id, "a6");
			_filled_guard($scope0_reason, 3) && _patch_write($scope3_id, "wf", m, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wh", on);
			$cg__input_a && _patch_render($scope3_id, "a7");
			_client_guard($scope0_reason, 3) && _patch_render($scope3_id, "a8");
			_patch_render($scope3_id, "a9", $fg__input_a && "g");
			_scope($scope3_id, {
				f: $wi__input_a && m,
				g: a,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a4"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "wh", on, 1);
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "a7", "e");
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a8", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.a,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		h: $ui__input_show && on
	}) || ($fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "xe", input.a, !$sg__input_a), $fg__input_o && $ui__input_show && _patch_write($scope0_id, "xg", input.o, !_server_guard($scope0_reason, 3)));
}, 1);
