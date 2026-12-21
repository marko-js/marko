// tags/panel.marko
const $template$1 = "<!><!><output> </output>";
const $walks$1 = "b%bD l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%bD ;<!><!><output> </output>",
	"__tests__/tags/panel.marko/shell#3": "__tests__/tags/panel.marko/shell#3;b%;<!><!><!>",
	"__tests__/tags/panel.marko/shell#4": "__tests__/tags/panel.marko/shell#4 !__tests__/tags/panel.marko/effect#1; D ;<button class=read> </button>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 0), $sg__input_a = _server_guard($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $f2__closures;
	$fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a);
	const f = _bind_resume(function() {
		return input.a;
	}, "__tests__/tags/panel.marko/fn/$f#0", $scope0_id);
	let out = "";
	_if(() => {
		if (input.y) {
			const $scope1_id = _scope_id();
			$f2__closures ||= new Set();
			_for_of([1], (i) => {
				const $scope2_id = _scope_id();
				_html(`<button class=read>${_text_mark($scope2_id, "#text/1", f(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/tags/panel.marko/effect#1");
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko/subscribe/f#2", $cg__input_a);
				_subscribe(_unfilled_if($scope0_reason, 0) && $f2__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "4:4"), $cg__input_a && "__tests__/tags/panel.marko/subscribe/f#2");
			}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko/shell#4", 0, 0);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/panel.marko/shell#3"], $scope0_reason, 1);
	_html(`<output>${_text_mark($scope0_id, "#text/1", out, 1, 0, 0)}</output>`);
	_scope($scope0_id, {
		input_a: input.a,
		f: (!$sg__input_a || _unfilled_if($scope0_reason, 1) || $f2__closures) && f,
		"ClosureScopes:f/8": _write_if($scope0_reason, 0) && $f2__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_a: ["input.a"],
		f: "1:8"
	}) || $fg__input_a && (!$sg__input_a || _unfilled_if($scope0_reason, 1) || $f2__closures) && _patch_write($scope0_id, "PatchMarkedWrite:f", f, !$sg__input_a) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/f#5", "f");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=toggle>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=toggle>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let y = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		a: input.a,
		y
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/y#1", y);
	_scope($scope0_id, {
		y,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { y: "1:6" });
}, 1);
