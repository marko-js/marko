// tags/text-field.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/text-field.marko/effect#0"]];
_shells({ "__tests__/tags/text-field.marko": "__tests__/tags/text-field.marko !__tests__/tags/text-field.marko/effect#0; ;<input>" });
var text_field_default = _template("__tests__/tags/text-field.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 1), $fg__input_valueChange = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.value, input.valueChange, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/text-field.marko/effect#0");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/text-field.marko/setup/input_value+input_valueChange#1", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 2) && $ui__input_value__OR__input_valueChange && input.value,
		input_valueChange: $ui__input_value__OR__input_valueChange && input.valueChange
	}, "__tests__/tags/text-field.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#input/0": ["valueChange", "5:26"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 1)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<form>${_w0}</form>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&l`)(" b")};${((_w0) => `<form>${_w0}</form>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_q = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<form>");
	_set_scope_reason($uf__input_q << 1 | $uf__input_q << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_field_default({ value: input.q });
	_patch_child_end();
	_html("</form>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
