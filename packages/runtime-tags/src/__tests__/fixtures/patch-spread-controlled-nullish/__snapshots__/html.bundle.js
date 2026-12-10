// template.marko
_shells({ a: "a !a0 a1 a2; b b ;<input><input><details><summary>s</summary></details>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input.field, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}<input${_attrs(input.box, "b", $scope0_id, "input", 1, $scope0_reason, 1)}>${_el_mark($scope0_id, "b")}<details${_attrs(input.more, "c", $scope0_id, "details", 1, $scope0_reason, 2)}><summary>s</summary></details>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, {});
}, 1);
