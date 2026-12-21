// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = false;
	_html(`<input type=checkbox><input${_attr_input_checked($scope0_id, "#input/0", checked)} type=checkbox>${_el_mark($scope0_id, "#input/0")}<input${_attr_input_checked($scope0_id, "#input/1", checked, undefined)} type=checkbox>${_el_mark($scope0_id, "#input/1")}<button>Update</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
