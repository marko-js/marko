// template.marko
const $template = "<form><input></form>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D ;<form><input></form>" });
function $valueChange(v) {
	console.log("change", v);
}
_resume("__tests__/template.marko_0/valueChange", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", input.q, $valueChange, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}</form>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange", "2:24"] });
}, 1);
