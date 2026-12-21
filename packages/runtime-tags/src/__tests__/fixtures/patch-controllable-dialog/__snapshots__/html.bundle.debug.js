// template.marko
const $template = "<main><dialog><p>Body</p></dialog></main>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D ;<main><dialog><p>Body</p></dialog></main>" });
function $openChange(next) {
	document.querySelector("main").dataset.open = String(next);
}
_resume("__tests__/template.marko/fn/$openChange#0", $openChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><dialog${_attr_dialog_open($scope0_id, "#dialog/0", input.open, $openChange, 3, $scope0_reason, 0)}><p>Body</p></dialog>${_el_mark($scope0_id, "#dialog/0")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#dialog/0": ["openChange", "2:27"] });
}, 1);
