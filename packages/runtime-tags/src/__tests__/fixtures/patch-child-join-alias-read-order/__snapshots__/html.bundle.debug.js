// tags/child.marko
const $template$1 = "<em> </em><p> </p><!><button class=t>t</button>";
const $walks$1 = "D lD l%b b";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;D lD l%b ;<em> </em><p> </p><!><button class=t>t</button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 1)}</em><p>${_text_mark($scope0_id, "#text/1", input.a + input.b, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.a, $wg__input_a)}</i>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_a#3");
			_scope($scope1_id, {}, "__tests__/tags/child.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	$fg__input_a && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a#3", "input_a");
	_patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b+a#2", (($fg__input_b ? " input_b" : "") + ($fg__input_a ? " input_a" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.b,
		open
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		open: "1:6"
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks$1, $walks$1)};${((_w0, _w1) => `${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		a: input.x,
		b: "n" + n
	});
	_patch_child_end();
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	child_default({
		a: "m" + n,
		b: input.y
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
