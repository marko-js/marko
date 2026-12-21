// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = false;
	_html(`<input${_attr_input_checked($scope0_id, "#input/0", checked, _resume_scoped(function(v) {
		checked = v;
	}, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id))}${_attrs_partial(input.attrs, {
		checked: 1,
		checkedChange: 1
	}, "#input/0", $scope0_id, "input")}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["checkedChange", "2:39"] });
}, 1);
