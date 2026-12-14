// template.marko
_shells({ a: "a !a0; b ;<input class=left><input class=typed>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input class=left${_attrs_partial(input.attrs, { class: 1 }, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}<input class=typed${_attrs_partial(input.attrs, { class: 1 }, "b", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
