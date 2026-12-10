// tags/member-box.marko
_shells({ b: "b !b0;D l ;<b> </b><button class=flip>flip</button>" });
var member_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let obj = input.o;
	const m = obj.v ? obj.k : "x";
	const out = m + input.a;
	_html(`<b>${_text_mark($scope0_id, "a", out)}</b><button class=flip>flip</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b0");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "wj", m, 1);
	_patch_render($scope0_id, "b1", $fg__input_a && "f");
	_scope($scope0_id, {
		f: input.a,
		j: _write_if($scope0_reason, 1) && m
	}) || $fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_o = _filled_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			member_box_default({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	$fg__input_o && _patch_render($scope0_id, "a0", "e");
	$fg__input_a && _patch_render($scope0_id, "a1", "f");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		e: input.o,
		f: input.a,
		g: open
	}) || ($fg__input_o && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 1)), $fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 2)));
}, 1);
