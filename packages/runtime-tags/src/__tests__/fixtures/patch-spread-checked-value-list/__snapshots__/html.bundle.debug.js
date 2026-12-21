// template.marko
const $template = "<input>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko/effect/input_pick#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/input_pick#0; ;<input>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input.pick, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_pick#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["...input.pick", "1:11"],
		"EventAttributes:#input/0": ["...input.pick", "1:11"]
	});
}, 1);
