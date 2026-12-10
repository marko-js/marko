// template.marko
_shells({ a: "a !a2;D b lD ;<fieldset><input type=radio class=a><input type=radio class=b></fieldset><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let note = "";
	_html(`<fieldset><input${_attr_input_checkedValue($scope0_id, "a", input.picked, _bind_resume(function(next) {
		note = next;
	}, "a0", $scope0_id), "a", 3, $scope0_reason, 0)} type=radio class=a>${_el_mark($scope0_id, "a")}<input${_attr_input_checkedValue($scope0_id, "b", input.picked, _bind_resume(function(next) {
		note = next;
	}, "a1", $scope0_id), "b", 3, $scope0_reason, 0)} type=radio class=b>${_el_mark($scope0_id, "b")}</fieldset><p>${_text_mark($scope0_id, "c", note, 1, 0, 0)}</p>`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {});
}, 1);
