// template.marko
_shells({ a: "a !a5;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_o = _filled_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const Box = { content: _content("a0", ({ o, a }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				let x = o;
				let y = o;
				const out = x + y + a;
				_html(`<b>${_text_mark($scope2_id, "a", out)}</b><button class=flip>flip</button>${_el_mark($scope2_id, "b")}`);
				_script($scope2_id, "a1");
				!_client_guard($scope2_reason, 1) && _patch_render($scope2_id, "a2");
				_scope($scope2_id, {
					f: a,
					g: x,
					h: y
				});
			}, $scope1_id) };
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Box.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a4");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a5");
	$fg__input_o && _patch_render($scope0_id, "a3", "e");
	$fg__input_a && _patch_render($scope0_id, "a4", "f");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		e: input.o,
		f: input.a,
		g: open
	}) || ($fg__input_o && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 1)), $fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 2)));
}, 1);
