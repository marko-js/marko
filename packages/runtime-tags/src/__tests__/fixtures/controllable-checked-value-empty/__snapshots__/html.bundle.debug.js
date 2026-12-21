// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let selected = null;
	_html(`<input${_attr_input_checkedValue($scope0_id, "#input/0", selected, _resume_scoped((_new_selected) => selected = _new_selected, "__tests__/template.marko/fn/$checkedValueChange#0", $scope0_id), "")} type=checkbox>${_el_mark($scope0_id, "#input/0")}<output>${_text_mark($scope0_id, "#text/1", selected === undefined ? "undefined" : selected === null ? "null" : "value=" + selected)}</output>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["checkedValueChange"] });
}, 1);
