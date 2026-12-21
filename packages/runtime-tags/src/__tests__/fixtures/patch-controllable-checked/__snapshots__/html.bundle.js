// template.marko
_shells({ a: "a !a1;E l ;<main><h1> </h1><input type=checkbox></main>" });
function $checkedChange(next) {
	document.querySelector("main").dataset.agree = String(next);
}
_resume("a0", $checkedChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><input${_attr_input_checked($scope0_id, "b", input.agree, $checkedChange, 3, $scope0_reason, 1)} type=checkbox>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
