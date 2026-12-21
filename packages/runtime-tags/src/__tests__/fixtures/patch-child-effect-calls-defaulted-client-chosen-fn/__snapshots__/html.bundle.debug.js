// tags/label-view.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/label-view.marko": "__tests__/tags/label-view.marko; ;<output></output>" });
function $fmt() {
	return "none";
}
_resume("__tests__/tags/label-view.marko/fn/$fmt#0", $fmt);
var label_view_default = _template("__tests__/tags/label-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fmt = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const fmt = input.fmt ?? $fmt;
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/label-view.marko/effect/fmt#1", 1, $fg__input_fmt);
	_scope($scope0_id, { fmt }, "__tests__/tags/label-view.marko", 0, { fmt: "1:8" }) || $fg__input_fmt && _patch_write($scope0_id, "PatchMarkedWrite:fmt", fmt, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#2"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)(" b")};${((_w0) => `${_w0}<button>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	let upper = false;
	const up = _bind_resume(() => "U" + input.title, "__tests__/template.marko/fn/$up#0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "__tests__/template.marko/fn/$low#1", $scope0_id);
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	label_view_default({ fmt: upper ? up : low });
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_render($scope0_id, "__tests__/template.marko/setup/upper+up+low#4", (($fg__input_title ? " up" : "") + ($fg__input_title ? " low" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/upper#3", upper);
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		up,
		low,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		up: "2:8",
		low: "3:8"
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:up", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:low", low, !$sg__input_title));
}, 1);
