// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = [1];
	_html(`<input${_attr_input_checkedValue($scope0_id, "#input/0", checked, _resume_scoped(function(v) {
		checked = v.map((it) => Number(it));
	}, "__tests__/template.marko/fn/$checkedValueChange#0", $scope0_id), 0)} type=checkbox>${_el_mark($scope0_id, "#input/0")}<input${_attr_input_checkedValue($scope0_id, "#input/1", checked, _resume_scoped(function(v) {
		checked = v.map((it) => Number(it));
	}, "__tests__/template.marko/fn/$checkedValueChange2#1", $scope0_id), "1")} type=checkbox>${_el_mark($scope0_id, "#input/1")}<input${_attr_input_checkedValue($scope0_id, "#input/2", checked, _resume_scoped(function(v) {
		checked = v.map((it) => Number(it));
	}, "__tests__/template.marko/fn/$checkedValueChange3#2", $scope0_id), 2)} type=checkbox>${_el_mark($scope0_id, "#input/2")}<span>${_text_mark($scope0_id, "#text/3", checked)}</span><button>Reset</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["checkedValueChange", "3:53"],
		"ControlledHandler:#input/1": ["checkedValueChange", "4:55"],
		"ControlledHandler:#input/2": ["checkedValueChange", "5:53"]
	});
}, 1);
