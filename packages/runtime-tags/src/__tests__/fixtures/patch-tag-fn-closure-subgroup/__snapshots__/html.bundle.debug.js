// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/code-block.marko": "__tests__/tags/code-block.marko;D ;<div> </div>" });
var code_block_default = _template("__tests__/tags/code-block.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b__OR__input_c = _unfilled_if($scope0_reason, 0), $ui__input_a__OR__input_b__OR__input_c__OR__input_d = _unfilled_if($scope0_reason, 4), $fg__input_a = _filled_guard($scope0_reason, 5), $fg__input_b = _filled_guard($scope0_reason, 6), $fg__input_c = _filled_guard($scope0_reason, 7), $fg__input_d = _filled_guard($scope0_reason, 8), $fg__input_a__OR__input_b__OR__input_c = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_a && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 5));
	$fg__input_b && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 6));
	$fg__input_c && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_c", input.c, !_server_guard($scope0_reason, 7));
	const f = _bind_resume(function(t) {
		return t + input.a + input.b + input.c;
	}, "__tests__/tags/code-block.marko/fn/$f#0", $scope0_id);
	_html(`<div>${_text_mark($scope0_id, "#text/0", f(input.d), _write_guard($scope0_reason, 4), $scope0_reason, 4)}</div>`);
	(!_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6) || !_client_guard($scope0_reason, 7)) && _patch_render($scope0_id, "__tests__/tags/code-block.marko/setup/input_a+input_b+input_c#1", (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "") + ($fg__input_c ? " input_c" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "__tests__/tags/code-block.marko/setup/input_d+f#2", (($fg__input_d ? " input_d" : "") + ($fg__input_a__OR__input_b__OR__input_c ? " f" : "")).slice(1), $scope0_reason, 4);
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 3) && ($ui__input_a__OR__input_b__OR__input_c || $ui__input_a__OR__input_b__OR__input_c__OR__input_d) && input.a,
		input_b: _write_if($scope0_reason, 2) && ($ui__input_a__OR__input_b__OR__input_c || $ui__input_a__OR__input_b__OR__input_c__OR__input_d) && input.b,
		input_c: _write_if($scope0_reason, 1) && ($ui__input_a__OR__input_b__OR__input_c || $ui__input_a__OR__input_b__OR__input_c__OR__input_d) && input.c,
		input_d: _write_if($scope0_reason, 0) && $ui__input_a__OR__input_b__OR__input_c__OR__input_d && input.d,
		f: _write_if($scope0_reason, 8) && $ui__input_a__OR__input_b__OR__input_c__OR__input_d && f
	}, "__tests__/tags/code-block.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		input_c: ["input.c"],
		input_d: ["input.d"],
		f: "1:8"
	}) || ($fg__input_d && $ui__input_a__OR__input_b__OR__input_c && _patch_write($scope0_id, "PatchMarkedWrite:input_d", input.d, !_server_guard($scope0_reason, 8)), $fg__input_a__OR__input_b__OR__input_c && _unfilled_if($scope0_reason, 8) && _patch_write($scope0_id, "PatchMarkedWrite:f", f, !_server_guard($scope0_reason, 0)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>b</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>b</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let b = "b";
	_html(`<button>b</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(10142 | (_updates_from($scope0_reason, 0) << 5 | _updates_from($scope0_reason, 1) << 11 | _updates_from($scope0_reason, 2) << 15 | _updates_from($scope0_reason, 3) << 17));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	code_block_default({
		a: input.a,
		b,
		c: input.c,
		d: input.d
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/b#1", b);
	_scope($scope0_id, {
		b,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { b: "1:6" });
}, 1);
