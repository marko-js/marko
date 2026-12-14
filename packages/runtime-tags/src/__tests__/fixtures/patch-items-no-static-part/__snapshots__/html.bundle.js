// template.marko
_shells({ a: "a; b ;<span>x</span><p>y</p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_class_items("", { on: input.on }, $scope0_id, "a", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<p${_attr_style_items("", { color: input.color }, $scope0_id, "b", $scope0_reason, 1)}>y</p>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 1))}`);
	_scope($scope0_id, {});
}, 1);
