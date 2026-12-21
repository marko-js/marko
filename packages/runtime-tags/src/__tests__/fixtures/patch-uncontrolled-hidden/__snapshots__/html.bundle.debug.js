// template.marko
const $template = "<form><input type=hidden name=id></form>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D ;<form><input type=hidden name=id></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", input.id, undefined, 11, $scope0_reason, 0)} type=hidden name=id>${_el_mark($scope0_id, "#input/0")}</form>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
