// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: "a4 !a1;b%b D ;<!><!><button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $sg__input_a = _server_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $wi__input_a = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			let x = 1;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.a, $wg__input_a)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a0");
					_subscribe($wi__input_a && $input_a__closures, _scope($scope2_id, {}), "a0", $wg__input_a);
					return 0;
				}
			}, $scope1_id, "a", 1, 1, 0, 0, 1);
			_html(`<button>${_text_mark($scope1_id, "c", x + input.b)}</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a1");
			_patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 2) && "^f");
			_patch_let($scope1_id, "a3", x);
			_scope($scope1_id, {
				d: _write_if($scope0_reason, 2) && x,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_b && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: (!$sg__input_a || _unfilled_if($scope0_reason, 0) || $input_a__closures) && input.a,
		f: input.b,
		g: $wi__input_a && $input_a__closures
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_a || _unfilled_if($scope0_reason, 0) || $input_a__closures) && _patch_write($scope0_id, "xe", input.a, !$sg__input_a) && _patch_subscribers($scope0_id, "a5", "e"), $fg__input_b && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 2)));
}, 1);
