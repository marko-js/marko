// tags/member-box.marko
const $template$1 = "<b> </b><button class=flip>flip</button>";
const $walks$1 = "D l b";
const $setup$1 = [[], ["__tests__/tags/member-box.marko/effect#0"]];
_shells({ "__tests__/tags/member-box.marko": "__tests__/tags/member-box.marko !__tests__/tags/member-box.marko/effect#0;D l ;<b> </b><button class=flip>flip</button>" });
var member_box_default = _template("__tests__/tags/member-box.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let obj = input.o;
	const m = obj.v ? obj.k : "x";
	const out = m + input.a;
	_html(`<b>${_text_mark($scope0_id, "#text/0", out)}</b><button class=flip>flip</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/member-box.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchWrite:m", m, 1);
	_patch_render($scope0_id, "__tests__/tags/member-box.marko/setup/input_a+m#1", $fg__input_a && "input_a");
	_scope($scope0_id, {
		input_a: input.a,
		m: _write_if($scope0_reason, 1) && m
	}, "__tests__/tags/member-box.marko", 0, {
		input_a: ["input.a"],
		m: "2:8"
	}) || $fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1));
});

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
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			member_box_default({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_o#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a#3");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_o && _patch_render($scope0_id, "__tests__/template.marko/setup/input_o#2", "input_o");
	$fg__input_a && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#3", "input_a");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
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
