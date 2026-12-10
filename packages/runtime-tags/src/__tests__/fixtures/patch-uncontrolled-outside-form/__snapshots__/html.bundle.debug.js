// template.marko
const $template = "<input class=left><input class=typed>";
const $walks = " b b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; b ;<input class=left><input class=typed>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_q = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.q, 0, 1, $scope0_reason, 0)} class=left>${_el_mark($scope0_id, "#input/0", $wg__input_q)}<input${_attr_input_value($scope0_id, "#input/1", input.q, 0, 1, $scope0_reason, 0)} class=typed>${_el_mark($scope0_id, "#input/1", $wg__input_q)}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
