// template.marko
_shells({ a: "a !a1; D b lD ;<form method=POST action=/send><input name=msg><input name=plain></form><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	_html(`<form method=POST action=/send><input${_attr_input_value($scope0_id, "b", msg, _resume_scoped((_new_msg) => msg = _new_msg, "a0", $scope0_id))} name=msg>${_el_mark($scope0_id, "b")}<input${_attr_input_value($scope0_id, "c", input.plain, 0, 1, $scope0_reason, 1)} name=plain>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 1))}</form>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "d", msg)}</p>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, { i: msg });
}, 1);
