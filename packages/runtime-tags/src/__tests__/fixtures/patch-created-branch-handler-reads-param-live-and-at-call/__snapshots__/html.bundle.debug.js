// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%;<!><!><!>",
	"__tests__/tags/child.marko_1*shell": "__tests__/tags/child.marko_1*shell;D l ;<span> </span><button class=log>log</button>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a2 = _filled_guard($scope0_reason, 3), $fg__input_b = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span><button class=log>log</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/tags/child.marko_1_input_a#0:4", 1, $fg__input_a);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_a#0:4/setup");
			_patch_render($scope1_id, "__tests__/tags/child.marko_1_input_a#0:4_input_b#0:5/setup", (($fg__input_a ? " ^input_a" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_b" : "")).slice(1), $scope0_reason, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/child.marko_1*shell"], $scope0_reason, 2);
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko_1_input_a#0:4/setup", "input_a");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko_1_input_b#0:5/setup", "input_b");
	_scope($scope0_id, {
		input_a: input.a,
		input_b: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_a || _unfilled_if($scope0_reason, 1)) && input.b
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_a2 && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)), $fg__input_b && $ui__input_show__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=bump>bump</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=bump>bump</button>${_w0}${_w1}<!>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 2), $uf__input_b = _updates_from($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let a = "s";
	_html(`<button class=bump>bump</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | $uf__input_show << 5 | _updates_from($scope0_reason, 3) << 7 | $uf__input_b << 9);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	child_default({
		show: input.show,
		a: input.a,
		b: input.b
	});
	_patch_child_end();
	_set_scope_reason(158 | ($uf__input_show << 5 | $uf__input_b << 9));
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	child_default({
		show: input.show,
		a,
		b: input.b
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_a#8/fill", a);
	_scope($scope0_id, {
		a,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { a: "1:6" });
}, 1);
