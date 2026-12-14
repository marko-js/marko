// template.marko
_shells({
	a0: "a0;D ;<span> </span>",
	a: "a;b%;<!><!><!>",
	a3: "a3;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 8), $wg__input_a = _write_guard($scope0_reason, 8), $wi__input_show__OR__input_wrap__OR__input_a__OR__input_b = _write_if($scope0_reason, 5), $ui__input_wrap__OR__input_a__OR__input_b = _unfilled_if($scope0_reason, 4), $ui__input_show__OR__input_a__OR__input_b = _unfilled_if($scope0_reason, 3), $ui__input_show__OR__input_wrap__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_wrap__OR__input_a = _unfilled_if($scope0_reason, 1), $fg__input_wrap = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 6), $fg__input_a = _filled_guard($scope0_reason, 8), $fg__input_b = _filled_guard($scope0_reason, 9);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.wrap ? "aside" : null, { title: input.a + input.b }, 1, _content("a0", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`<span>${_text_mark($scope2_id, "a", input.a, $wg__input_a, $scope0_reason, 8)}</span>`);
				$cg__input_a && _patch_render($scope2_id, "a1");
				_subscribe(_unfilled_if($scope0_reason, 8) && $input_a__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_wrap__OR__input_a__OR__input_b && _scope_with_id($scope1_id) }), $cg__input_a && "a1", $wg__input_a);
				$wg__input_a || _resume_branch($scope2_id);
			}, $scope1_id, 0), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
			_patch_render($scope1_id, "a2", ((_filled_guard($scope0_reason, 7) ? " ^e" : "") + (_filled_guard($scope0_reason, 8) ? " ^f" : "") + (_filled_guard($scope0_reason, 9) ? " ^g" : "")).slice(1), $scope0_reason, 4);
			$wi__input_show__OR__input_wrap__OR__input_a__OR__input_b && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["a3"], $scope0_reason, 6);
	$fg__input_wrap && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "a7", "g");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 3) && ($ui__input_show__OR__input_a__OR__input_b || $ui__input_wrap__OR__input_a__OR__input_b) && input.wrap,
		f: _write_if($scope0_reason, 2) && ($ui__input_show__OR__input_wrap__OR__input_b || $ui__input_wrap__OR__input_a__OR__input_b || _unfilled_if($scope0_reason, 8)) && input.a,
		g: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_wrap__OR__input_a || $ui__input_wrap__OR__input_a__OR__input_b) && input.b,
		i: _write_if($scope0_reason, 8) && $input_a__closures
	}) || ($fg__input_wrap && $ui__input_show__OR__input_a__OR__input_b && _patch_write($scope0_id, "xe", input.wrap, !_server_guard($scope0_reason, 7)), $fg__input_a && $ui__input_show__OR__input_wrap__OR__input_b && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 8)) && ($cg__input_show || _client_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "f"), $fg__input_b && $ui__input_show__OR__input_wrap__OR__input_a && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 9)));
}, 1);
