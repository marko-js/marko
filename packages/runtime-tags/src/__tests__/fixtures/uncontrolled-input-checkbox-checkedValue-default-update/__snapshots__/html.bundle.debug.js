// template.marko
const initialValue = ["a"];
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = initialValue;
	_html(`<input${_attr_input_checkedValue($scope0_id, "#input/0", initialValue, 0, "a")} type=checkbox><input${_attr_input_checkedValue($scope0_id, "#input/1", initialValue, 0, "b")} type=checkbox><input${_attr_input_checkedValue($scope0_id, "#input/2", value, 0, "b")} type=checkbox>${_el_mark($scope0_id, "#input/2")}<input${_attr_input_checkedValue($scope0_id, "#input/3", value, undefined, "b")} type=checkbox>${_el_mark($scope0_id, "#input/3")}<button>Update</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
