// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: "a3 a7!a4;b%b ;<!><!><button>flip</button>",
	a2: "a2 a8;D ;<b> </b>"
});
function $two(v) {
	return v + 2;
}
function $one(v) {
	return v + 1;
}
_resume("a1", $two);
_resume("a0", $one);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let flip = input.start;
			const one = $one;
			const two = $two;
			const pick = flip ? two : one;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "a", pick(10))}</b>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a2"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a4");
			_patch_write($scope1_id, "wd", one, 1);
			_patch_write($scope1_id, "we", two, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wf", on);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a5");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "a6", flip);
			_scope($scope1_id, {
				d: one,
				e: two,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "wf", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.start,
		f: $ui__input_show && on
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 1));
}, 1);
