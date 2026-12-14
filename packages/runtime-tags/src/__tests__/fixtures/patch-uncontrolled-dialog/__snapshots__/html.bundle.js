// template.marko
_shells({ a: "a; ;<dialog><p>Body</p></dialog>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<dialog${_attr_dialog_open($scope0_id, "a", input.open, 0, 1, $scope0_reason, 0)}><p>Body</p></dialog>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
}, 1);
