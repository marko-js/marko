// template.marko
const $template = "<form><input></form>";
const $walks = "D l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;D ;<form><input></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", input.v, 0, 5, $scope0_reason, 2)}${_attr("type", input.type, $scope0_id, "#input/0", $scope0_reason, 1)}>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
