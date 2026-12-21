// tags/panel.marko
const $template$1 = "<!><!><output> </output>";
const $walks$1 = "b%bD l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%bD ;<!><!><output> </output>",
	"__tests__/tags/panel.marko/shell#1": "__tests__/tags/panel.marko/shell#1;b%;<!><!><!>",
	"__tests__/tags/panel.marko/shell#4": "__tests__/tags/panel.marko/shell#4 !__tests__/tags/panel.marko/effect#0; D ;<button class=read> </button>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_y = _client_guard($scope0_reason, 2), $ui__input_x = _unfilled_if($scope0_reason, 0), $wi__input_x = _write_if($scope0_reason, 0), $sg__input_a = _server_guard($scope0_reason, 1), $fg__input_a2 = _filled_guard($scope0_reason, 1), $fg__input_y = _filled_guard($scope0_reason, 2), $cg__input_x = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let out = "";
	_if(() => {
		if (input.x) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 1);
			const v = input.a;
			$fg__input_a && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !$sg__input_a);
			_if(() => {
				if (input.y) {
					const $scope2_id = _scope_id();
					_html(`<button class=read>${_text_mark($scope2_id, "#text/1", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope2_id, "#button/0")}`);
					_script($scope2_id, "__tests__/tags/panel.marko/effect#0");
					$cg__input_a && _patch_render($scope2_id, "__tests__/tags/panel.marko/setup/v#5");
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "4:4");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/panel.marko/shell#4"], $scope0_reason, 2);
			$fg__input_a && $cg__input_y && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/v#5", "v");
			$cg__input_a && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_a#2");
			$cg__input_y && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_y#3");
			_scope($scope1_id, {
				v,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/panel.marko", "2:2", { v: "3:10" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko/shell#1"], $scope0_reason, 0);
	_html(`<output>${_text_mark($scope0_id, "#text/1", out, 1, 0, 0)}</output>`);
	$fg__input_a2 && $cg__input_x && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_a#2", "input_a");
	$fg__input_y && $cg__input_x && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_y#3", "input_y");
	_scope($scope0_id, {
		input_a: $wi__input_x && ($ui__input_x || _unfilled_if($scope0_reason, 1)) && input.a,
		input_y: $wi__input_x && ($ui__input_x || _unfilled_if($scope0_reason, 2)) && input.y
	}, "__tests__/tags/panel.marko", 0, {
		input_a: ["input.a"],
		input_y: ["input.y"]
	}) || ($fg__input_a2 && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a), $fg__input_y && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=toggle>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=toggle>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let y = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(32 | (_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		a: input.a,
		x: input.x,
		y
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/y#1", y);
	_scope($scope0_id, {
		y,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { y: "1:6" });
}, 1);
