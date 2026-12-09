// template.marko
_shells({ a: "a !a1;D ;<form><input></form>" });
function $valueChange(v) {
	console.log("change", v);
}
_resume("a0", $valueChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form><input${_attr_input_value($scope0_id, "a", input.q, $valueChange, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}</form>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
