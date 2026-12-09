// template.marko
_shells({ a: "a; ;<span style=display:block>x</span>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_style_items("display:block", { color: input.color }, $scope0_id, "a", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
}, 1);
