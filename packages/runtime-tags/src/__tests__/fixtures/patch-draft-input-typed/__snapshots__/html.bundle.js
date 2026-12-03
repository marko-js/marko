// template.marko
_shells({ a: "a !a1;D l ;<p> </p><input>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let d = input.x;
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p><input${_attr_input_value($scope0_id, "b", d, _resume_scoped((_new_d) => d = _new_d, "a0", $scope0_id))}>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", d, 1, $scope0_reason, 0);
	_scope($scope0_id, { f: d });
}, 1);
