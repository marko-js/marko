// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const $valueChange = _resume_scoped((_new_count) => count = _new_count, "__tests__/template.marko/fn/$valueChange2#0", $scope0_id);
	_html(`<button><input${_attr_input_value($scope0_id, "#input/1", count, $valueChange)}>${_el_mark($scope0_id, "#input/1")}<input${_attr_input_value($scope0_id, "#input/2", count, $valueChange)}>${_el_mark($scope0_id, "#input/2")}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		count,
		$valueChange
	}, "__tests__/template.marko", 0, {
		count: "1:5",
		$valueChange: 0,
		"ControlledHandler:#input/1": ["valueChange"],
		"ControlledHandler:#input/2": ["valueChange"]
	});
}, 1);
