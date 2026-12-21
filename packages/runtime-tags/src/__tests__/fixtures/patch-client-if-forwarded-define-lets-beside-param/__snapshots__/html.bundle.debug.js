// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_o = _filled_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const Outer = { content: _content("__tests__/template.marko/content#1", ({ o, a }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				const Box = { content: _content("__tests__/template.marko/content#2", ({ o2, a2 }) => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					let x = o2;
					let y = o2;
					const out = x + y + a2;
					_html(`<b>${_text_mark($scope3_id, "#text/0", out)}</b><button class=flip>flip</button>${_el_mark($scope3_id, "#button/1")}`);
					_script($scope3_id, "__tests__/template.marko/effect#3");
					!_client_guard($scope3_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko/setup/a2+x+y#7");
					_scope($scope3_id, {
						a2,
						x,
						y
					}, "__tests__/template.marko", "4:6", {
						a2: "4:23",
						x: "5:12",
						y: "6:12"
					});
				}, $scope2_id) };
				_set_scope_reason(_updates_from($scope2_reason, 1) << 1 | _updates_from($scope2_reason, 2) << 3);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				Box.content({
					o2: o,
					a2: a
				});
				_patch_child_end();
				_write_if($scope2_reason, 0) && _scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:4");
			}, $scope1_id) };
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			Outer.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_o#5");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a#6");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope2) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_o && _patch_render($scope0_id, "__tests__/template.marko/setup/input_o#5", "input_o");
	$fg__input_a && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#6", "input_a");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#4", open);
	_scope($scope0_id, {
		input_o: input.o,
		input_a: input.a,
		open
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"],
		open: "1:6"
	}) || ($fg__input_o && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 1)), $fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 2)));
}, 1);
