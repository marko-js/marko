// template.marko
_shells({ a: "a !a6;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_o = _filled_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const Outer = { content: _content("a3", ({ o, a }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				const Box = { content: _content("a0", ({ o2, a2 }) => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					let x = o2;
					let y = o2;
					const out = x + y + a2;
					_html(`<b>${_text_mark($scope3_id, "a", out)}</b><button class=flip>flip</button>${_el_mark($scope3_id, "b")}`);
					_script($scope3_id, "a1");
					!_client_guard($scope3_reason, 1) && _patch_render($scope3_id, "a2");
					_scope($scope3_id, {
						f: a2,
						g: x,
						h: y
					});
				}, $scope2_id) };
				_set_scope_reason(_updates_from($scope2_reason, 1) << 1 | _updates_from($scope2_reason, 2) << 3);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				Box.content({
					o2: o,
					a2: a
				});
				_patch_child_end();
				_write_if($scope2_reason, 0) && _scope($scope2_id, { a: _existing_scope($childScope) });
			}, $scope1_id) };
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			Outer.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a4");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a6");
	$fg__input_o && _patch_render($scope0_id, "a4", "e");
	$fg__input_a && _patch_render($scope0_id, "a5", "f");
	_patch_let($scope0_id, "a7", open);
	_scope($scope0_id, {
		e: input.o,
		f: input.a,
		g: open
	}) || ($fg__input_o && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 1)), $fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 2)));
}, 1);
