// template.marko
_shells({
	a2: "a2;D ;<b> </b>",
	a3: "a3;D ;<p> </p>",
	a: "a !;D l%;<form method=POST action=/main><input name=main></form><!><!>",
	a1: [[[
		["Pa", "a3"],
		[
			"Pb",
			"a2",
			"1"
		],
		"a5"
	]], ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_thread = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<form method=POST action=/main><input${_attr_input_value($scope0_id, "a", input.main, 0, 1, $scope0_reason, 1)} name=main>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}</form>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.thread, (thread) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", thread, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
				_scope($scope2_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_await($scope1_id, "b", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", x)}</b>`);
				_scope($scope3_id, {});
			}, 1, 1, 0, 0, 0, 0, 1);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	$fg__input_thread && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a0", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.thread,
		i: $wi__input_show && p
	}) || $fg__input_thread && $ui__input_show && _patch_write($scope0_id, "xh", input.thread, !_server_guard($scope0_reason, 3));
}, 1);
