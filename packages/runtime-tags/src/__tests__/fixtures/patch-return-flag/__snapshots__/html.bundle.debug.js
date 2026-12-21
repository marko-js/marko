// tags/x.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = [[]];
_shells({ "__tests__/tags/x.marko": "^__tests__/tags/x.marko," });
var x_default = _template("__tests__/tags/x.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/x.marko/setup/input_p+input_q#0", (($fg__input_p ? " input_p" : "") + ($fg__input_q ? " input_q" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		input_q: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}, "__tests__/tags/x.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/y.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/y.marko": "^__tests__/tags/y.marko," });
var y_default = _template("__tests__/tags/y.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.p + "?";
	return $return;
});

// tags/gate.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b1bD l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/gate.marko": "__tests__/tags/gate.marko;b1bD ;<!><!><p> </p>" });
var gate_default = _template("__tests__/tags/gate.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const flag = $global$1.flag;
	const $inputonXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? x_default : y_default, {
		p: "k",
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputonXY_scope, "__tests__/tags/gate.marko/var/v#0");
	_html(`<p>${_text_mark($scope0_id, "#text/2", v + flag, 1, (2 | $uf__input_on) << 1, 0)}</p>`);
	_fill_global_subscribe("__tests__/tags/gate.marko/global/$global_flag#1", $scope0_id);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "PatchWrite:v", v, 1);
	_patch_render($scope0_id, "__tests__/tags/gate.marko/setup/flag+v#2", "flag", (2 | $uf__input_on) << 1, 0);
	_scope($scope0_id, {
		flag: $ui__input_on && flag,
		v: ($ui__input_on || _unfilled_if()) && v
	}, "__tests__/tags/gate.marko", 0, {
		flag: "3:8",
		v: "4:22"
	}) || $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:flag", flag);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	gate_default({ on });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#1", on);
	_scope($scope0_id, {
		on,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { on: "1:6" });
}, 1);
