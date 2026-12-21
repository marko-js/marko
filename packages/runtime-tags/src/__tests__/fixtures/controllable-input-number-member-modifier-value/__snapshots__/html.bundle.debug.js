// tags/custom-input.marko
var custom_input_default = _template("__tests__/tags/custom-input.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.value, input.valueChange && _resume_scoped(($next) => input.valueChange(parseInt($next)), "__tests__/tags/custom-input.marko/fn/$valueChange#0", $scope0_id))} type=number>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/custom-input.marko/effect#1");
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 0) && input.value,
		input_valueChange: input.valueChange
	}, "__tests__/tags/custom-input.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#input/0": ["valueChange"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 0;
	const $childScope = _peek_scope_id();
	custom_input_default({
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", value)} ${_text_mark($scope0_id, "#text/2", typeof value, 2)}</span>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
