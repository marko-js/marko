// template.marko
_shells({ a: "a !a1;D ;<p> </p>" });
function $label() {
	return "ready";
}
_resume("a0", $label);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const label = $label;
	_html(`<p>${_text_mark($scope0_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</p>`);
	_script($scope0_id, "a1", $wg__input_title);
	_patch_write($scope0_id, "we", label, 1);
	_scope($scope0_id, { e: label });
}, 1);
