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
			const Box = { content: _content("__tests__/template.marko/content#1", ({ o, a }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				let x = o;
				let y = o;
				const out = x + y + a;
				_html(`<b>${_text_mark($scope2_id, "#text/0", out)}</b><button class=flip>flip</button>${_el_mark($scope2_id, "#button/1")}`);
				_script($scope2_id, "__tests__/template.marko/effect#2");
				!_client_guard($scope2_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/setup/a+x+y#6");
				_scope($scope2_id, {
					a,
					x,
					y
				}, "__tests__/template.marko", "3:4", {
					a: "3:20",
					x: "4:10",
					y: "5:10"
				});
			}, $scope1_id) };
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Box.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_o#4");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a#5");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_o && _patch_render($scope0_id, "__tests__/template.marko/setup/input_o#4", "input_o");
	$fg__input_a && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#5", "input_a");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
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
