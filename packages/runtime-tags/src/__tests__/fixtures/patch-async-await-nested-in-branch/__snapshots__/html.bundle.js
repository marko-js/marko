// template.marko
_shells({
	a4: "a4;D%c%;<em><!>:<!></em>",
	a5: [[[["Pa", "a4"]]], ";b%;<!><!><!>"],
	a: "a !a6;D%b ;<main><!><button>interactive</button></main>",
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_outer = _client_guard($scope0_reason, 3), $wg__input_outer = _write_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_outer__OR__input_inner = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_inner = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_outer = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_inner__closures;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_inner__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.outer, (outer) => {
				const $scope2_id = _scope_id();
				const $await_content__outer__closures = /* @__PURE__ */ new Set();
				_await($scope2_id, "a", input.inner, (inner) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", outer, $wg__input_outer, $scope0_reason, 3)}:${_text_mark($scope3_id, "b", inner, $wg__input_inner * 2, $scope0_reason, 4)}</em>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a0", $cg__input_outer);
					_subscribe(_unfilled_if($scope0_reason, 3) && $await_content__outer__closures, _scope($scope3_id, {}), $cg__input_outer && "a0", $wg__input_outer || $wg__input_inner);
					$wg__input_outer || $wg__input_inner || _resume_branch($scope3_id);
				}, 1, 0, 0, 0, $scope0_reason, 4);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a1", 1);
				$wi__input_show__OR__input_outer__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _scope($scope2_id, { j: _write_if($scope0_reason, 3) && (_unfilled_if($scope0_reason, 3) || _unfilled_if($scope0_reason, 2)) && $await_content__outer__closures }), _client_guard($scope0_reason, 4) && "a1", 0);
				$wi__input_show__OR__input_outer__OR__input_inner && _resume_branch($scope2_id);
			}, 1, 0, 0, 0, $scope0_reason, 3);
			$cg__input_outer && _patch_render($scope1_id, "a2");
			$wi__input_show__OR__input_outer__OR__input_inner && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_html(`<button>interactive</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a6");
	$fg__input_outer && $cg__input_show && _patch_render($scope0_id, "a2", "f");
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.outer,
		g: $wi__input_show && ($ui__input_show || $ui__input_inner) && input.inner,
		i: _write_if($scope0_reason, 4) && ($ui__input_inner || $ui__input_show) && $input_inner__closures
	}) || ($fg__input_outer && $ui__input_show && _patch_write($scope0_id, "xf", input.outer, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xg", input.inner, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "g"));
}, 1);
