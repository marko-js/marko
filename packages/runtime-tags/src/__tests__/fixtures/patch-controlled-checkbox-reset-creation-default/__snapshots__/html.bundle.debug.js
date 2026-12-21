// template.marko
const $template = "<form><input type=checkbox><button type=reset></button></form>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D ;<form><input type=checkbox><button type=reset></button></form>" });
function $checkedChange(v) {
	console.log("change", v);
}
_resume("__tests__/template.marko/fn/$checkedChange#0", $checkedChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_checked($scope0_id, "#input/0", input.on, $checkedChange, 3, $scope0_reason, 0)} type=checkbox>${_el_mark($scope0_id, "#input/0")}<button type=reset></button></form>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["checkedChange", "2:43"] });
}, 1);
