// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 a4!a2;b%b ;<!><!><button>flip</button>",
	a0: "a0 a5;D%c%;<b><!> <!></b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		let flip = item.start;
		const one = "one";
		const two = "two";
		const pick = flip ? two : one;
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope2_id, "b", pick, 2)}</b>`);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2");
		_patch_write($scope1_id, "wh", one, 1);
		_patch_write($scope1_id, "wi", two, 1);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "we", on);
		_filled_guard($scope0_reason, 0) && _patch_let($scope1_id, "a3", flip);
		_scope($scope1_id, {
			h: one,
			i: two
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "we", on, 1);
	_scope($scope0_id, { e: $ui__input_items && on });
}, 1);
