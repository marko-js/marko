// tags/gate.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/gate.marko": "__tests__/tags/gate.marko;D ;<p> </p>" });
var gate_default = _template("__tests__/tags/gate.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 1), $fg__input_p = _filled_guard($scope0_reason, 2), $uf__input_on__OR__input_p = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const flag = input.on && $global$1.flag;
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.p + flag, 1, (2 | $uf__input_on__OR__input_p) << 1, 0)}</p>`);
	_fill_global_subscribe("__tests__/tags/gate.marko/global/$global_flag#0", $scope0_id, _client_guard($scope0_reason, 1));
	_filled_guard($scope0_reason, 1) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_on", input.on, 1);
	_patch_render($scope0_id, "__tests__/tags/gate.marko/setup/input_p+flag#1", (($fg__input_p ? " input_p" : "") + (_filled_guard((2 | $uf__input_on) << 1, 0) ? " flag" : "")).slice(1), (2 | $uf__input_on__OR__input_p) << 1, 0);
	_scope($scope0_id, {
		input_on: (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && input.on,
		input_p: ($ui__input_on__OR__input_p || _unfilled_if()) && input.p,
		flag: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_p && flag
	}, "__tests__/tags/gate.marko", 0, {
		input_on: ["input.on"],
		input_p: ["input.p"],
		flag: "1:8"
	}) || ($fg__input_p && ($ui__input_on__OR__input_p || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_on) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:flag", flag, !_server_guard((2 | $uf__input_on) << 1, 0)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>more</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>more</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let p = "k";
	_html(`<button>more</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	gate_default({
		on: true,
		p
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/p#1", p);
	_scope($scope0_id, {
		p,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { p: "1:6" });
}, 1);
