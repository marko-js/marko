// tags/child.marko
const $setup = [[]];
_shells({ b: "b," });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_script($scope0_id, "b0", 0, ($fg__input_a || $fg__input_b) && ($cg__input_a || $cg__input_b ? 2 : 1), (($fg__input_a ? " c" : "") + ($fg__input_b ? " d" : "")).slice(1), (!$cg__input_a || !$cg__input_b) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		c: input.a,
		d: input.b
	}) || ($fg__input_a && _patch_write($scope0_id, "xc", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "xd", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		["a0"],
		["c>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => ` D /${_w0}&l`)("")};${/*@__PURE__*/ ((_w0) => `<button class=q> </button>${_w0}`)("")}`],
	a4: "a4,<p>ok</p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "b", q)}</button>${_el_mark($scope1_id, "a")}`);
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "c", 0);
			child_default({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", q);
			_patch_let($scope1_id, "a2", r);
			_scope($scope1_id, {
				d: q,
				c: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3", "a4"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
