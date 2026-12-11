// template.marko
_shells({
	a4: "a4 !a0; D%c%;<button class=inc><!>:<!></button>",
	a: "a !a5; b%;<button class=swap>swap</button><!><!>",
	a3: [[[["Pa", "a4"], "a8"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_start = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				let n = input.start;
				_html(`<button class=inc>${_text_mark($scope2_id, "b", n)}:${_text_mark($scope2_id, "c", x, 2)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a1", $cg__input_start);
				_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "a2", n);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_start__closures, _scope($scope2_id, { f: n }), $cg__input_start && "a1");
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a7", p);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || $ui__input_start) && input.start,
		h: $wi__input_show && p,
		i: _write_if($scope0_reason, 3) && ($ui__input_start || $ui__input_show) && $input_start__closures
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xg", input.start, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a6", "g");
}, 1);
