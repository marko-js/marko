// template.marko
_shells({ a: "a !a1;D ;<form><input type=checkbox><button type=reset></button></form>" });
function $checkedChange(v) {
	console.log("change", v);
}
_resume("a0", $checkedChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_checked($scope0_id, "a", input.on, $checkedChange, 3, $scope0_reason, 0)} type=checkbox>${_el_mark($scope0_id, "a")}<button type=reset></button></form>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
