// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 0;
	_html(`<input${_attr_input_value($scope0_id, "#input/0", value, _resume_scoped((_new_value) => value = parseInt(_new_value), "__tests__/template.marko/fn/$valueChange#0", $scope0_id))} type=number>${_el_mark($scope0_id, "#input/0")}<span>${_text_mark($scope0_id, "#text/1", value)} ${_text_mark($scope0_id, "#text/2", typeof value, 2)}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange"] });
}, 1);
