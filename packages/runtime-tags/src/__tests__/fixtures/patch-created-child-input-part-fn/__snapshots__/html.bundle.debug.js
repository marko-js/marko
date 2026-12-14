// tags/label-view.marko
const $template$3 = "<output></output>";
const $walks$3 = " b";
const $setup$3 = [[]];
_shells({ "__tests__/tags/label-view.marko": "__tests__/tags/label-view.marko; ;<output></output>" });
var label_view_default = _template("__tests__/tags/label-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/label-view.marko_0_input#2", 1, $fg__input);
	_scope($scope0_id, { input }, "__tests__/tags/label-view.marko", 0, { input: 0 }) || $fg__input && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// tags/mid.marko
const $template$2 = $template$3;
const $walks$2 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup$2 = [
	[],
	[],
	["#childScope/0>", $setup$3]
];
_shells({ "__tests__/tags/mid.marko": [$setup$2, `;${((_w0) => `/${_w0}&`)(" b")};${$template$3}`] });
var mid_default = _template("__tests__/tags/mid.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	label_view_default({ get: input.get });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/mid.marko", 0);
});

// tags/child.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<button>inc</button>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$2);
const $setup$1 = [
	[],
	["__tests__/tags/child.marko_0"],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/child.marko": [$setup$1, `;${((_w0) => `/${_w0}& b`)($walks$2)};${((_w0) => `${_w0}<button>inc</button>`)($template$2)}`] });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0), $fg__input_upper = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	let n = 0;
	const up = _resume_scoped(() => "U" + input.title + n, "__tests__/tags/child.marko_0/up", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "__tests__/tags/child.marko_0/low", $scope0_id);
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	mid_default({ get: input.upper ? up : low });
	_patch_child_end();
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/child.marko_0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/child.marko_0_input_title#4_n#6/setup", $fg__input_title && "input_title");
	_patch_render($scope0_id, "__tests__/tags/child.marko_0_input_upper#5_up#8_low#9/setup", (($fg__input_upper ? " input_upper" : "") + ($fg__input_title ? " low" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/tags/child.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		input_title: input.title,
		input_upper: input.upper,
		n,
		up: _write_if($scope0_reason, 1) && up,
		low,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, {
		input_title: ["input.title"],
		input_upper: ["input.upper"],
		n: "1:6",
		up: "2:8",
		low: "3:8"
	}) || ($fg__input_upper && _patch_write($scope0_id, "PatchMarkedWrite:input_upper", input.upper, !_server_guard($scope0_reason, 1)), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:low", low, !$sg__input_title));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2), $fg__input_upper = _filled_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({
				title: input.title,
				upper: input.upper
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_upper#0:5/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_title && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko_1_input_title#0:4/setup", "input_title");
	$fg__input_upper && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko_1_input_upper#0:5/setup", "input_upper");
	_scope($scope0_id, {
		input_title: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.title,
		input_upper: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.upper
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_upper: ["input.upper"]
	}) || ($fg__input_title && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)), $fg__input_upper && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_upper", input.upper, !_server_guard($scope0_reason, 3)));
}, 1);
