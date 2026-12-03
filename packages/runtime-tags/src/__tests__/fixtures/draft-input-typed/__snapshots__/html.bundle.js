// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = input.x;
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p><input${_attr_input_value($scope0_id, "b", d, _resume_scoped((_new_d) => d = _new_d, "a0", $scope0_id))}>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { f: d });
}, 1);
