// tags/panel.marko
const $template = "<!><!><output> </output>";
const $walks = "b%bD l";
const $setup$1 = [[]];
_shells({
	b: "b;b%bD ;<!><!><output> </output>",
	b3: "b3;b%;<!><!><!>",
	b2: "b2 !b0; D ;<button class=read> </button>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_y = _client_guard($scope0_reason, 2), $ui__input_x = _unfilled_if($scope0_reason, 0), $wi__input_x = _write_if($scope0_reason, 0), $sg__input_a = _server_guard($scope0_reason, 1), $fg__input_a2 = _filled_guard($scope0_reason, 1), $fg__input_y = _filled_guard($scope0_reason, 2), $cg__input_x = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let out = "";
	_if(() => {
		if (input.x) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 1);
			const v = input.a;
			$fg__input_a && _patch_write($scope1_id, "xb", v, !$sg__input_a);
			_if(() => {
				if (input.y) {
					const $scope2_id = _scope_id();
					_html(`<button class=read>${_text_mark($scope2_id, "b", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope2_id, "a")}`);
					_script($scope2_id, "b0");
					$cg__input_a && _patch_render($scope2_id, "b1");
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["b2"], $scope0_reason, 2);
			$fg__input_a && $cg__input_y && _patch_render($scope1_id, "b1", "b");
			$cg__input_a && _patch_render($scope1_id, "b4");
			$cg__input_y && _patch_render($scope1_id, "b5");
			_scope($scope1_id, {
				b: v,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b3"], $scope0_reason, 0);
	_html(`<output>${_text_mark($scope0_id, "b", out, 1, 0, 0)}</output>`);
	$fg__input_a2 && $cg__input_x && _patch_render($scope0_id, "b4", "f");
	$fg__input_y && $cg__input_x && _patch_render($scope0_id, "b5", "g");
	_scope($scope0_id, {
		f: $wi__input_x && ($ui__input_x || _unfilled_if($scope0_reason, 1)) && input.a,
		g: $wi__input_x && ($ui__input_x || _unfilled_if($scope0_reason, 2)) && input.y
	}) || ($fg__input_a2 && $ui__input_x && _patch_write($scope0_id, "xf", input.a, !$sg__input_a), $fg__input_y && $ui__input_x && _patch_write($scope0_id, "xg", input.y, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button class=toggle>toggle</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let y = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(32 | (_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		a: input.a,
		x: input.x,
		y
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", y);
	_scope($scope0_id, {
		g: y,
		b: _existing_scope($childScope)
	});
}, 1);
