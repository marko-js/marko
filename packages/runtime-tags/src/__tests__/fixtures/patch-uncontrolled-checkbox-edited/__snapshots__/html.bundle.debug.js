// template.marko
const $template = "<form><input type=checkbox class=left><input type=checkbox class=checked></form>";
const $walks = "D b l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;D b ;<form><input type=checkbox class=left><input type=checkbox class=checked></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_on = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_checked($scope0_id, "#input/0", input.on, 0, 1, $scope0_reason, 0)} type=checkbox class=left>${_el_mark($scope0_id, "#input/0", $wg__input_on)}<input${_attr_input_checked($scope0_id, "#input/1", input.on, 0, 1, $scope0_reason, 0)} type=checkbox class=checked>${_el_mark($scope0_id, "#input/1", $wg__input_on)}</form>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
