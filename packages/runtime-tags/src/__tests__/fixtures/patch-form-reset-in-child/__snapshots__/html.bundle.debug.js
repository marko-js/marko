// tags/save-form.marko
const $template$1 = "<form method=POST action=/save><input name=plain></form>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/save-form.marko": "__tests__/tags/save-form.marko;D ;<form method=POST action=/save><input name=plain></form>" });
var save_form_default = _template("__tests__/tags/save-form.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/0", input.plain, 0, 1, $scope0_reason, 0)} name=plain>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {}, "__tests__/tags/save-form.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D l/${_w0}&`)("D l")};${((_w0) => `<p> </p>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.plain, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	save_form_default({ plain: input.plain });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
