// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D ;<p> </p>" });
function $label() {
	return "ready";
}
_resume("__tests__/template.marko/fn/$label#0", $label);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const label = $label;
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 0)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1", $wg__input_title);
	_patch_write($scope0_id, "PatchWrite:label", label, 1);
	_scope($scope0_id, { label }, "__tests__/template.marko", 0, { label: "5:8" });
	_debug_assert_hoist(label);
}, 1);
