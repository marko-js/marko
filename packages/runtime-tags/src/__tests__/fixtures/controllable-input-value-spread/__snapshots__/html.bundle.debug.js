// tags/my-input.marko
var my_input_default = _template("__tests__/tags/my-input.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input, "#input/0", $scope0_id, "input")}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/my-input.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/my-input.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "hello";
	const $childScope = _peek_scope_id();
	my_input_default({
		type: "text",
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", value)}</span>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
