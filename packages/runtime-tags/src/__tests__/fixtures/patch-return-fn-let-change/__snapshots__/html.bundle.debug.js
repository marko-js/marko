// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/make.marko": "^__tests__/tags/make.marko," });
var make_default = _template("__tests__/tags/make.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume((next) => {
		document.getElementById("out").textContent = "v:" + input.title + next;
	}, "__tests__/tags/make.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/make.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b`)("");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&b b`)("")};${((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("")}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let fn = make_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/fn#0");
	_patch_child_end();
	let x = 0;
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	const $xChange = fn || void 0;
	_patch_let($scope0_id, "__tests__/template.marko/fill/x#2", x, $xChange, 0, 0);
	_patch_bind($scope0_id, "PatchWrite:TagVariableChange:x", $xChange);
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope),
		"TagVariableChange:x": $xChange
	}, "__tests__/template.marko", 0, {
		x: "3:6",
		"TagVariableChange:x": ["xChange", "3:6"]
	});
}, 1);
