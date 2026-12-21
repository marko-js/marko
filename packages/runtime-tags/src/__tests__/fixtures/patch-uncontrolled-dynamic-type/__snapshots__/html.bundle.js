// template.marko
_shells({ a: "a;D ;<form><input></form>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "a", input.v, 0, 5, $scope0_reason, 2)}${_attr("type", input.type, $scope0_id, "a", $scope0_reason, 1)}>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {});
}, 1);
