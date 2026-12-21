// tags/label-text.marko
const $template$2 = "<p> </p>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/label-text.marko": "__tests__/tags/label-text.marko;D ;<p> </p>" });
var label_text_default = _template("__tests__/tags/label-text.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/label-text.marko", 0);
});

// tags/pass.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/pass.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)("D l")};${$template$2}`] });
var pass_default = _template("__tests__/tags/pass.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_set_scope_reason((2 | $uf__input_x) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	label_text_default({ v: input.x + $global$1.suffix });
	_patch_child_end();
	_fill_global_subscribe("__tests__/tags/pass.marko/global/$global_suffix#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_x) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_x", input.x, 1);
	_scope($scope0_id, {
		input_x: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/pass.marko", 0, { input_x: ["input.x"] });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button> </button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& D l`)($walks$1)};${((_w0) => `${_w0}<button> </button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	pass_default({ x: "a" });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
