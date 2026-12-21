// template.marko
_shells({ a: "a !a0;D ;<form><input type=submit></form>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "a", input.label, void 0, 11, $scope0_reason, 0)} type=submit>${_el_mark($scope0_id, "a")}</form>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
