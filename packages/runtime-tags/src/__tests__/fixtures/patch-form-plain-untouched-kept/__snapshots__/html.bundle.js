// template.marko
_shells({ a: "a;D ;<form method=post><input name=title></form>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=post><input${_attr_input_value($scope0_id, "a", input.post.title, 0, 1, $scope0_reason, 0)} name=title>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {});
}, 1);
