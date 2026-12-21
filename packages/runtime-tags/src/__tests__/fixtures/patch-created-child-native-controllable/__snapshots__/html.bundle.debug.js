// tags/field.marko
const $template$2 = "<input>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/field.marko/effect#0"]];
_shells({ "__tests__/tags/field.marko": "__tests__/tags/field.marko !__tests__/tags/field.marko/effect#0; ;<input>" });
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 1), $fg__input_valueChange = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.value, input.valueChange, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/field.marko/effect#0");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/field.marko/setup/input_value+input_valueChange#1", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 2) && $ui__input_value__OR__input_valueChange && input.value,
		input_valueChange: $ui__input_value__OR__input_valueChange && input.valueChange
	}, "__tests__/tags/field.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#input/0": ["valueChange", "1:26"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 1)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 2)));
});

// tags/page-b.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/page-b.marko": [$setup$1, `;${((_w0) => `/${_w0}&D l`)(" b")};${((_w0) => `${_w0}<output> </output>`)($template$2)}`] });
var page_b_default = _template("__tests__/tags/page-b.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let text = "a";
	_set_scope_reason(10);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	field_default({
		value: text,
		valueChange: _resume_scoped((_new_text) => text = _new_text, "__tests__/tags/page-b.marko/fn/$valueChange#0", $scope0_id)
	});
	_patch_child_end();
	_html(`<output>${_text_mark($scope0_id, "#text/1", text)}</output>`);
	_patch_let($scope0_id, "__tests__/tags/page-b.marko/fill/text#1", text);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/page-b.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			page_b_default({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
