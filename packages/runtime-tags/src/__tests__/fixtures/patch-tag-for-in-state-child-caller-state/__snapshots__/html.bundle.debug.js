// tags/child.marko
const $template$2 = "<span><!><!><!></span>";
const $walks$2 = "D%b%b%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D%b%b%;<span><!><!><!></span>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}${_text_mark($scope0_id, "#text/1", input.b, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}${_text_mark($scope0_id, "#text/2", typeof input.get === "function" ? input.get() : "", _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// tags/shape.marko
const $template$1 = "<!><!><button></button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/shape.marko_0"]];
_shells({
	"__tests__/tags/shape.marko": "__tests__/tags/shape.marko !__tests__/tags/shape.marko_0;b%b ;<!><!><button></button>",
	"__tests__/tags/shape.marko_1*shell": "__tests__/tags/shape.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/shape.marko_2*shell": [[
		["__tests__/tags/shape.marko_2_s#0:7/subscribe"],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`]
});
var shape_default = _template("__tests__/tags/shape.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 3), $cg__input_sel = _client_guard($scope0_reason, 2), $ui__input_obj = _unfilled_if($scope0_reason, 1), $sg__input_b = _server_guard($scope0_reason, 3), $cg__input_obj = _client_guard($scope0_reason, 1), $fg__input_sel = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_b__closures;
	const $s__closures = new Set();
	let s = 0;
	_for_in(input.obj, (k, v) => {
		const $scope1_id = _scope_id(), $fg__input_obj = _filled_guard($scope0_reason, 1);
		$input_b__closures ||= new Set();
		$fg__input_obj && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 1));
		_if(() => {
			if (k === input.sel) {
				const $scope2_id = _scope_id();
				_set_scope_reason(126);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				child_default({
					a: v + s,
					b: input.b
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 3) && ($cg__input_b || $cg__input_obj || $cg__input_sel) && _patch_subscribe($scope2_id, "__tests__/tags/shape.marko_2_input_b#0:6/subscribe");
				_patch_render($scope2_id, "__tests__/tags/shape.marko_2_input_b#0:6_s#0:7_v#1:4/setup", ((_filled_guard($scope0_reason, 3) ? " ^^input_b" : "") + (_filled_guard($scope0_reason, 1) ? " ^v" : "")).slice(1));
				_subscribe($s__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_b__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/tags/shape.marko", "1:36"), $cg__input_b && "__tests__/tags/shape.marko_2_input_b#0:6/subscribe", 0), "__tests__/tags/shape.marko_2_s#0:7/subscribe", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/shape.marko_2*shell"], $scope0_reason, 0);
		$fg__input_obj && $cg__input_sel && _patch_render($scope1_id, "__tests__/tags/shape.marko_2_v#1:4/setup", "v");
		$cg__input_sel && _patch_render($scope1_id, "__tests__/tags/shape.marko_1_input_sel#0:5/setup");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 2) && k,
			v,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/shape.marko", "1:12", {
			"#LoopKey": "1:16",
			v: "1:19"
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/shape.marko_1*shell", $scope0_reason, 1);
	_html(`<button></button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/shape.marko_0");
	$fg__input_sel && $cg__input_obj && _patch_render($scope0_id, "__tests__/tags/shape.marko_1_input_sel#0:5/setup", "input_sel");
	_patch_let($scope0_id, "__tests__/tags/shape.marko_0_s#7/fill", s);
	_scope($scope0_id, {
		input_sel: _write_if($scope0_reason, 1) && ($ui__input_obj || _unfilled_if($scope0_reason, 2)) && input.sel,
		input_b: (!$sg__input_b || $ui__input_obj || $input_b__closures) && input.b,
		s,
		"ClosureScopes:input_b/9": _write_if($scope0_reason, 3) && $input_b__closures,
		"ClosureScopes:s/10": $s__closures
	}, "__tests__/tags/shape.marko", 0, {
		input_sel: ["input.sel"],
		input_b: ["input.b"],
		s: "1:6"
	}) || ($fg__input_sel && $ui__input_obj && _patch_write($scope0_id, "PatchMarkedWrite:input_sel", input.sel, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && (!$sg__input_b || $ui__input_obj || $input_b__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !$sg__input_b) && ($cg__input_obj || $cg__input_sel) && _patch_subscribers($scope0_id, "__tests__/tags/shape.marko_0_input_b#6/subscribers", "input_b"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=b>b</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=b>b</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let b = "x";
	_html(`<button class=b>b</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(128 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	shape_default({
		obj: input.obj,
		sel: input.sel,
		b
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_b#6/fill", b);
	_scope($scope0_id, {
		b,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { b: "1:6" });
}, 1);
