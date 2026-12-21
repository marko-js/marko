// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = "start";
	const $valueChange = _resume_scoped((_new_x) => x = _new_x, "__tests__/template.marko/fn/$valueChange2#0", $scope0_id);
	_html(`<button>${_text_mark($scope0_id, "#text/1", x)}</button>${_el_mark($scope0_id, "#button/0")}<input${_attr_input_value($scope0_id, "#input/2", x, $valueChange)}>${_el_mark($scope0_id, "#input/2")}<input${_attr_input_value($scope0_id, "#input/3", x, $valueChange)}>${_el_mark($scope0_id, "#input/3")}<input${_attr_input_value($scope0_id, "#input/4", x, $valueChange)}>${_el_mark($scope0_id, "#input/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		x,
		$valueChange
	}, "__tests__/template.marko", 0, {
		x: "1:6",
		$valueChange: 0,
		"ControlledHandler:#input/2": ["valueChange"],
		"ControlledHandler:#input/3": ["valueChange"],
		"ControlledHandler:#input/4": ["valueChange"]
	});
}, 1);
