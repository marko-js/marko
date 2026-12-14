// template.marko
const $template = "<input>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko_0_input_attrs#3", "__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_input_attrs#3 __tests__/template.marko_0; ;<input>" });
function $valueChange(next) {
	document.body.dataset.v = next;
}
_resume("__tests__/template.marko_0/valueChange", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.v, $valueChange, 3, $scope0_reason, 1)}${_attrs_partial(input.attrs, {
		value: 1,
		valueChange: 1
	}, "#input/0", $scope0_id, "input", 0, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_input_attrs#3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange", "1:37"] });
}, 1);
