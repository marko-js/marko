// tags/fmt-x.marko
const $template = "<em> </em>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<em> </em>" });
function $fmt(b) {
	return b + "km";
}
_resume("b0", $fmt);
var fmt_x_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_x = _unfilled_if($scope0_reason, 0), $uf__input_x = _updates_from($scope0_reason, 0), $cg__input_x = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const fmt = $fmt;
	_html(`<em>${_text_mark($scope0_id, "a", fmt($global$1.brand) + input.x, 1, (2 | $uf__input_x) << 1, 0)}</em>`);
	_fill_global_subscribe("b1", $scope0_id, $cg__input_x);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_x) << 1, 0) && _patch_write($scope0_id, "wd", input.x, 1);
	_unfilled_if((2 | $uf__input_x) << 1, 0) && _patch_write($scope0_id, "we", fmt, 1);
	$cg__input_x && _patch_render($scope0_id, "b2");
	_scope($scope0_id, {
		d: ($ui__input_x || _unfilled_if()) && input.x,
		e: ($ui__input_x || _unfilled_if()) && fmt
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& b`)("D l")};${((_w0) => `${_w0}<button class=toggle>+</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	fmt_x_default({ x });
	_patch_child_end();
	_html(`<button class=toggle>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", x);
	_scope($scope0_id, {
		c: x,
		a: _existing_scope($childScope)
	});
}, 1);
