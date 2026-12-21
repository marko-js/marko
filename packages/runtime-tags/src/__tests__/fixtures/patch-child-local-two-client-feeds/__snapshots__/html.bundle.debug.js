// tags/child.marko
const $template$1 = "<div><!><button id=c>c</button></div>";
const $walks$1 = "D%b l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;D%b ;<div><!><button id=c>c</button></div>",
	"__tests__/tags/child.marko/shell#2": "__tests__/tags/child.marko/shell#2 __tests__/tags/child.marko/setup/c#5;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_label__OR__input_other = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_other = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 4), $fg__input_other = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let c = 0;
	_html("<div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_label__OR__input_other = _filled_guard($scope0_reason, 2);
			const l = input.label + input.other + "!";
			$fg__input_label__OR__input_other && _patch_write($scope1_id, "PatchMarkedWrite:l", l, !_server_guard($scope0_reason, 2));
			_html(`<p>${_text_mark($scope1_id, "#text/0", l + "#" + c)}</p>`);
			_patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_label+input_other#6", ((_filled_guard($scope0_reason, 4) ? " ^input_label" : "") + (_filled_guard($scope0_reason, 5) ? " ^input_other" : "")).slice(1), $scope0_reason, 2);
			_patch_render($scope1_id, "__tests__/tags/child.marko/setup/c+l#7", $fg__input_label__OR__input_other && "l");
			_scope($scope1_id, {
				l,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/child.marko", "3:4", { l: "4:12" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/child.marko/shell#2"], $scope0_reason, 3);
	_html(`<button id=c>c</button>${_el_mark($scope0_id, "#button/1")}</div>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_label#3", "input_label");
	$fg__input_other && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_other#4", "input_other");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/c#1", c);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_other || $ui__input_label__OR__input_other) && input.label,
		input_other: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_label || $ui__input_label__OR__input_other) && input.other,
		c
	}, "__tests__/tags/child.marko", 0, {
		input_label: ["input.label"],
		input_other: ["input.other"],
		c: "1:6"
	}) || ($fg__input_label && $ui__input_show__OR__input_other && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4)), $fg__input_other && $ui__input_show__OR__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_other", input.other, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button id=p>p</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}& l`)($walks$1)};${((_w0) => `<main>${_w0}<button id=p>p</button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html("<main>");
	_set_scope_reason(2622 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		show: input.show,
		label: n ? "X" : "Y",
		other: n ? "A" : "B"
	});
	_patch_child_end();
	_html(`<button id=p>p</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
