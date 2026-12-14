// template.marko
_shells({ a: "a; b ;<input class=left><input class=typed>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_q = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "a", input.q, 0, 1, $scope0_reason, 0)} class=left>${_el_mark($scope0_id, "a", $wg__input_q)}<input${_attr_input_value($scope0_id, "b", input.q, 0, 1, $scope0_reason, 0)} class=typed>${_el_mark($scope0_id, "b", $wg__input_q)}`);
	_scope($scope0_id, {});
}, 1);
