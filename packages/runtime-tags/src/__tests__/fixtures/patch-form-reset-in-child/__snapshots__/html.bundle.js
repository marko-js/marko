// tags/save-form.marko
const $template = "<form method=POST action=/save><input name=plain></form>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<form method=POST action=/save><input name=plain></form>" });
var save_form_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "a", input.plain, 0, 1, $scope0_reason, 0)} name=plain>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D l/${_w0}&`)("D l")};${((_w0) => `<p> </p>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.plain, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	save_form_default({ plain: input.plain });
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
