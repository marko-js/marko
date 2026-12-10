// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%;<!><!><!>",
	"__tests__/tags/child.marko_1*shell": "__tests__/tags/child.marko_1*shell;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 2), $sg__input_b = _server_guard($scope0_reason, 3), $ui__input_items__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_b2 = _filled_guard($scope0_reason, 3), $fg__input_a = _filled_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_b = _filled_guard($scope0_reason, 3);
		const d = input.b + "!";
		$fg__input_b && _unfilled_if($scope0_reason, 4) && _patch_write($scope1_id, "PatchMarkedWrite:d", d, !$sg__input_b);
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.a + d, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_b#0:4/setup");
		_patch_render($scope1_id, "__tests__/tags/child.marko_1_input_a#0:5_d#1/setup", ((_filled_guard($scope0_reason, 4) ? " ^input_a" : "") + ($fg__input_b ? " d" : "")).slice(1), $scope0_reason, 1);
		_scope($scope1_id, {
			d: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 1) && d,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "1:2", { d: "2:10" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/child.marko_1*shell", $scope0_reason, 2);
	$fg__input_b2 && $cg__input_items && _patch_render($scope0_id, "__tests__/tags/child.marko_1_input_b#0:4/setup", "input_b");
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "__tests__/tags/child.marko_1_input_a#0:5/setup", "input_a");
	_scope($scope0_id, {
		input_b: _write_if($scope0_reason, 2) && ($ui__input_items || _unfilled_if($scope0_reason, 3)) && input.b,
		input_a: _write_if($scope0_reason, 0) && ($ui__input_items__OR__input_b || _unfilled_if($scope0_reason, 1)) && input.a
	}, "__tests__/tags/child.marko", 0, {
		input_b: ["input.b"],
		input_a: ["input.a"]
	}) || ($fg__input_b2 && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !$sg__input_b), $fg__input_a && $ui__input_items__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=n>+</button><button class=l>l</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b b`)("b%c")};${((_w0) => `<!>${_w0}<button class=n>+</button><button class=l>l</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = "k";
	let list = ["p", "q"];
	_set_scope_reason(574 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		a: n,
		b: input.b,
		items: list
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/1")}<button class=l>l</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#6/fill", n);
	_patch_let($scope0_id, "__tests__/template.marko_0_list#7/fill", list);
	_scope($scope0_id, {
		n,
		list,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		list: "2:6"
	});
}, 1);
