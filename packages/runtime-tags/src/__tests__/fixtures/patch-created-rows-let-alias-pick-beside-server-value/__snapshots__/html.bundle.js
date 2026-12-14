// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !a2;b%b ;<!><!><button>flip</button>",
	a0: "a0 a4;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
		let obj = row.o;
		const m = obj.v ? obj.k : "x";
		const a = row.a + "";
		$fg__input_rows && _patch_write($scope1_id, "xk", a, !_server_guard($scope0_reason, 0));
		const out = m + a;
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", out)}</b>`);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2");
		$fg__input_rows && _patch_write($scope1_id, "wj", m, 1);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "we", on);
		_patch_render($scope1_id, "a3", $fg__input_rows && "k");
		_scope($scope1_id, {
			j: _write_if($scope0_reason, 0) && m,
			k: a
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	$ui__input_rows && _patch_write($scope0_id, "we", on, 1);
	_scope($scope0_id, { e: $ui__input_rows && on });
}, 1);
