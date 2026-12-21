// template.marko
const $template = "<input><p> </p>";
const $walks = " bD l";
const $setup = [[], ["__tests__/template.marko/effect/input_attrs#1", "__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/input_attrs#1 __tests__/template.marko/effect#2; bD ;<input><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = "a";
	_html(`<input${_attr_input_value($scope0_id, "#input/0", value, _resume_scoped(function(v) {
		value = v;
	}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), 3, 0, 0)}${_attrs_partial(input.attrs, {
		value: 1,
		valueChange: 1
	}, "#input/0", $scope0_id, "input", 0, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}<p>${_text_mark($scope0_id, "#text/1", value, 1, 0, 0)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange", "2:35"] });
}, 1);
