// template.marko
_shells({ a: "a;E l ;<main><h1> </h1><input></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><input${_attr_input_value($scope0_id, "b", input.value, 0, 1, $scope0_reason, 1)}>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 1))}</main>`);
	_scope($scope0_id, {});
}, 1);
