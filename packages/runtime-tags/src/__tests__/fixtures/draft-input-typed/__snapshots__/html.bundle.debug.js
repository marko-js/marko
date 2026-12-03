// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = input.x;
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p><input${_attr_input_value($scope0_id, "#input/1", d, _resume_scoped((_new_d) => d = _new_d, "__tests__/template.marko_0/valueChange", $scope0_id))}>${_el_mark($scope0_id, "#input/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { d }, "__tests__/template.marko", 0, {
		d: "1:8",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
