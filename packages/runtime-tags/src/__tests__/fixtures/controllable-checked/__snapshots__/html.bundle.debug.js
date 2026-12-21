// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = false;
	_html(`<input${_attr_input_checked($scope0_id, "#input/0", checked, _resume_scoped((_new_checked) => checked = _new_checked, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id))} type=checkbox>${_el_mark($scope0_id, "#input/0")}<span>${_text_mark($scope0_id, "#text/1", String(checked))}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["checkedChange"] });
}, 1);
