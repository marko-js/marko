// template.marko
_shells({
	a2: "a2;D%c%;<p><!>:<!></p>",
	a: "a !;b%;<!><!><!>",
	a1: [[[["Pa", "a2"], "a5"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", input.label, _write_guard($scope0_reason, 3), $scope0_reason, 3)}:${_text_mark($scope2_id, "b", x, 2)}</p>`);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a4", p);
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		g: $wi__input_show && p,
		h: _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
