// template.marko
_shells({
	a1: "a1 !a3;b%b ;<!><!><button>flip</button>",
	a: "a;b%;<!><!><!>",
	a2: [[[["Pa", "a1"]]], ";b%;<!><!><!>"],
	a0: "a0 a8;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_a = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_o = _filled_guard($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.o, (o) => {
				const $scope2_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4);
				let obj = o;
				const m = obj.v ? obj.k : "x";
				const a = input.a + "";
				$fg__input_a && _patch_write($scope2_id, "xi", a, !$sg__input_a);
				const out = m + a;
				_if(() => {
					{
						const $scope3_id = _scope_id();
						_html(`<b>${_text_mark($scope3_id, "a", out)}</b>`);
						_scope($scope3_id, { _: _scope_with_id($scope2_id) });
						return 0;
					}
				}, $scope2_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
				_html(`<button>flip</button>${_el_mark($scope2_id, "b")}`);
				_script($scope2_id, "a3");
				_filled_guard($scope0_reason, 3) && _patch_write($scope2_id, "wh", m, 1);
				!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wg", on);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a4", $cg__input_a);
				_patch_render($scope2_id, "a5", $fg__input_a && "i");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope2_id, {
					h: $wi__input_a && m,
					i: a
				}), $cg__input_a && "a4");
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a6");
			_write_if($scope0_reason, 1) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a2"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "wg", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a6", "e");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		f: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		g: $ui__input_show && on,
		i: $wi__input_a && ($ui__input_a || $ui__input_show) && $input_a__closures
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !$sg__input_a) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "f"));
}, 1);
