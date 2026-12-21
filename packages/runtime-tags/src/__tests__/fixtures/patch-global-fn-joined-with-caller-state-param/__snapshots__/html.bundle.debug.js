// tags/fmt-x.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/fmt-x.marko": "__tests__/tags/fmt-x.marko;D ;<em> </em>" });
function $fmt(b) {
	return b + "km";
}
_resume("__tests__/tags/fmt-x.marko/fn/$fmt#0", $fmt);
var fmt_x_default = _template("__tests__/tags/fmt-x.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_x = _unfilled_if($scope0_reason, 0), $uf__input_x = _updates_from($scope0_reason, 0), $cg__input_x = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const fmt = $fmt;
	_html(`<em>${_text_mark($scope0_id, "#text/0", fmt($global$1.brand) + input.x, 1, (2 | $uf__input_x) << 1, 0)}</em>`);
	_fill_global_subscribe("__tests__/tags/fmt-x.marko/global/$global_brand#1", $scope0_id, $cg__input_x);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_x) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_x", input.x, 1);
	_unfilled_if((2 | $uf__input_x) << 1, 0) && _patch_write($scope0_id, "PatchWrite:fmt", fmt, 1);
	$cg__input_x && _patch_render($scope0_id, "__tests__/tags/fmt-x.marko/setup/input_x+fmt#2");
	_scope($scope0_id, {
		input_x: ($ui__input_x || _unfilled_if()) && input.x,
		fmt: ($ui__input_x || _unfilled_if()) && fmt
	}, "__tests__/tags/fmt-x.marko", 0, {
		input_x: ["input.x"],
		fmt: "1:8"
	});
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)("D l")};${((_w0) => `${_w0}<button class=toggle>+</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	fmt_x_default({ x });
	_patch_child_end();
	_html(`<button class=toggle>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/x#1", x);
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
