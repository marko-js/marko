// tags/counter-box/index.marko
const $template$1 = "<span> </span><button class=mode>b</button>";
const $walks$1 = "D l b";
const $setup$1 = [[], ["__tests__/tags/counter-box/index.marko/effect#0"]];
_shells({ "__tests__/tags/counter-box/index.marko": "^__tests__/tags/counter-box/index.marko !__tests__/tags/counter-box/index.marko/effect#0;D l ;<span> </span><button class=mode>b</button>" });
_stateful_return("__tests__/tags/counter-box/index.marko");
var counter_box_default = _template("__tests__/tags/counter-box/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onA = _filled_guard($scope0_reason, 0), $fg__input_onB = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let mode = "a";
	_html(`<span>${_text_mark($scope0_id, "#text/0", mode)}</span><button class=mode>b</button>${_el_mark($scope0_id, "#button/1")}`);
	const $return = mode;
	_script($scope0_id, "__tests__/tags/counter-box/index.marko/effect#0");
	(!_client_guard($scope0_reason, 0) || !_client_guard($scope0_reason, 1)) && _patch_render($scope0_id, "__tests__/tags/counter-box/index.marko/setup/input_onA+input_onB+mode#2", (($fg__input_onA ? " input_onA" : "") + ($fg__input_onB ? " input_onB" : "")).slice(1));
	const $valueChange = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", (mode === "a" ? input.onA : input.onB) || void 0, 0, 0);
	_patch_let($scope0_id, "__tests__/tags/counter-box/index.marko/fill/mode#1", mode);
	_scope($scope0_id, {
		input_onA: input.onA,
		input_onB: input.onB,
		mode,
		"#TagVariableChange": $valueChange
	}, "__tests__/tags/counter-box/index.marko", 0, {
		input_onA: ["input.onA"],
		input_onB: ["input.onB"],
		mode: "1:6"
	}) || ($fg__input_onA && _patch_write($scope0_id, "PatchMarkedWrite:input_onA", input.onA, !_server_guard($scope0_reason, 0)), $fg__input_onB && _patch_write($scope0_id, "PatchMarkedWrite:input_onB", input.onB, !_server_guard($scope0_reason, 1)));
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button class=set>set</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#3"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&D l b`)($walks$1)};${((_w0) => `${_w0}<p> </p><button class=set>set</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = "none";
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let count = counter_box_default({
		onA: _resume_scoped(function(v) {
			last = "a" + v;
		}, "__tests__/template.marko/fn/$onA#0", $scope0_id),
		onB: _resume_scoped(function(v) {
			last = "b" + v;
		}, "__tests__/template.marko/fn/$onB#1", $scope0_id)
	});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/count#2");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", last, 1, 0, 0)}</p><button class=set>set</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
