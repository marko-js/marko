// tags/session-value.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = [[]];
_shells({ "__tests__/tags/session-value.marko": "^__tests__/tags/session-value.marko !," });
_stateful_return("__tests__/tags/session-value.marko");
var session_value_default = _template("__tests__/tags/session-value.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", _resume_scoped(function(next) {
		value = next;
	}, "__tests__/tags/session-value.marko/fn/$valueChange#0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/session-value.marko/fill/value#1", value);
	_scope($scope0_id, { "#TagVariableChange": $valueChange2 }, "__tests__/tags/session-value.marko", 0);
	_resume_branch($scope0_id);
	return $return;
});

// tags/draft-value.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/draft-value.marko": "^__tests__/tags/draft-value.marko !," });
_stateful_return("__tests__/tags/draft-value.marko");
var draft_value_default = _template("__tests__/tags/draft-value.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", _resume_scoped(function(next) {
		if (next !== undefined) value = next;
	}, "__tests__/tags/draft-value.marko/fn/$valueChange#0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/draft-value.marko/fill/value#1", value);
	_scope($scope0_id, { "#TagVariableChange": $valueChange2 }, "__tests__/tags/draft-value.marko", 0);
	_resume_branch($scope0_id);
	return $return;
});

// tags/text-area.marko
const $template$1 = "<textarea></textarea>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/text-area.marko/effect#0"]];
_shells({ "__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko !__tests__/tags/text-area.marko/effect#0; ;<textarea></textarea>" });
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_valueChange = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<textarea${_attr("name", input.name, $scope0_id, "#textarea/0", $scope0_reason, 1)}>${_attr_textarea_value($scope0_id, "#textarea/0", input.value, input.valueChange, 3, $scope0_reason, 0)}</textarea>${_el_mark($scope0_id, "#textarea/0")}`);
	_script($scope0_id, "__tests__/tags/text-area.marko/effect#0");
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_value+input_valueChange#1", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_valueChange && input.value,
		input_valueChange: $ui__input_value__OR__input_valueChange && input.valueChange
	}, "__tests__/tags/text-area.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#textarea/0": ["valueChange"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 2)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 3)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}<form>${_w2}<button>Send</button></form><p> </p>`)("", "", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `0${_w0}&0${_w1}&D/${_w2}& lD l`)("", "", " b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$3],
	["#childScope/2>", $setup$2],
	["#childScope/4>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1, _w2) => `0${_w0}&0${_w1}&D/${_w2}& lD l`)("", "", " b")};${((_w0, _w1, _w2) => `${_w0}${_w1}<form>${_w2}<button>Send</button></form><p> </p>`)("", "", $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let error = session_value_default({ value: input.error });
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/error#1");
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1, 1);
	let text = draft_value_default({ value: error && error.text || "" });
	_var($scope0_id, "#scopeOffset/3", $childScope2, "__tests__/template.marko/var/text#2");
	_patch_child_end();
	_html("<form>");
	_set_scope_reason(34);
	const $childScope3 = _peek_scope_id($scope0_id, "#childScope/4", 2);
	text_area_default({
		name: "text",
		value: text,
		valueChange: _resume_scoped((_new_text) => text = _new_text, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_patch_child_end();
	_html(`<button${_attr("disabled", !text.length)}>Send</button>${_el_mark($scope0_id, "#button/5")}</form><p>${_text_mark($scope0_id, "#text/6", text)}</p>`);
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2),
		"#childScope/4": _existing_scope($childScope3)
	}, "__tests__/template.marko", 0);
}, 1);
