// tags/counter-box/index.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/counter-box/index.marko": "^__tests__/tags/counter-box/index.marko !;D ;<span> </span>" });
_stateful_return("__tests__/tags/counter-box/index.marko");
var counter_box_default = _template("__tests__/tags/counter-box/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<span>${_text_mark($scope0_id, "#text/0", count)}</span>`);
	const $return = count;
	const $valueChange = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", input.onChange || void 0, $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/tags/counter-box/index.marko/fill/count#0", count);
	_scope($scope0_id, {
		input_onChange: input.onChange,
		"#TagVariableChange": $valueChange
	}, "__tests__/tags/counter-box/index.marko", 0, { input_onChange: ["input.onChange"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_onChange", input.onChange, !_server_guard($scope0_reason, 0));
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button class=mode>b</button><button class=set>set</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l b b`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#3"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&D l b b`)("D l")};${((_w0) => `${_w0}<p> </p><button class=mode>b</button><button class=set>set</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let mode = "a";
	let last = "none";
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let count = counter_box_default({ onChange: mode === "a" ? _resume_scoped(function(v) {
		last = "a" + v;
	}, "__tests__/template.marko/fn/$onChange#0", $scope0_id) : _resume_scoped(function(v) {
		last = "b" + v;
	}, "__tests__/template.marko/fn/$onChange2#1", $scope0_id) });
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/count#2");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", last, 1, 0, 0)}</p><button class=mode>b</button>${_el_mark($scope0_id, "#button/3")}<button class=set>set</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#4", mode);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
