// template.marko
_shells({ a: "a !a1;D ;<main><dialog><p>Body</p></dialog></main>" });
function $openChange(next) {
	document.querySelector("main").dataset.open = String(next);
}
_resume("a0", $openChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><dialog${_attr_dialog_open($scope0_id, "a", input.open, $openChange, 3, $scope0_reason, 0)}><p>Body</p></dialog>${_el_mark($scope0_id, "a")}</main>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
