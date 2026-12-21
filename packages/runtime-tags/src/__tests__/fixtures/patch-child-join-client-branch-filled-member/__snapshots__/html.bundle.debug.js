// tags/child.marko
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;b%b%b ;<!><!><!><button class=t>t</button>",
	"__tests__/tags/child.marko/shell#3": "__tests__/tags/child.marko/shell#3;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 3), $fg__input_b = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_a+input_b#6", ((_filled_guard($scope0_reason, 3) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_b" : "")).slice(1), $scope0_reason, 1);
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/child.marko/shell#3"], $scope0_reason, 2);
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_html(`<div></div>${_el_mark($scope2_id, "#div/0")}`);
			_script($scope2_id, "__tests__/tags/child.marko/effect/input_a#1", 1, _filled_guard($scope0_reason, 3));
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/tags/child.marko/setup/input_a#7");
			_scope($scope2_id, {}, "__tests__/tags/child.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a#4", "input_a");
	$fg__input_a && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a#7", "input_a");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#5", "input_b");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/open#2", open);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_a || _unfilled_if($scope0_reason, 1)) && input.b,
		open
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		open: "1:6"
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)), $fg__input_b && $ui__input_show__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = "k";
	let s = true;
	_set_scope_reason(574 | $uf__input_a << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		a: input.a,
		b: n,
		show: s
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 4) << 5 | $uf__input_a << 7 | _updates_from($scope0_reason, 3) << 9);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	child_default({
		a: input.a,
		b: input.b,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_patch_let($scope0_id, "__tests__/template.marko/fill/s#2", s);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
