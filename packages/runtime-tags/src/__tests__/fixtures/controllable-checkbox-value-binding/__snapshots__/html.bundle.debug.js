// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let v = "a";
	let h = "b";
	_html(`<input${_attr_input_value($scope0_id, "#input/0", v, _resume_scoped((_new_v) => v = _new_v, "__tests__/template.marko/fn/$valueChange#0", $scope0_id))}${_attr("type", input.checkboxType)}>${_el_mark($scope0_id, "#input/0")}<input${_attr_input_value($scope0_id, "#input/1", h, _resume_scoped((_new_h) => h = _new_h, "__tests__/template.marko/fn/$valueChange2#1", $scope0_id))}${_attr("type", input.hiddenType)}>${_el_mark($scope0_id, "#input/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["valueChange"],
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
