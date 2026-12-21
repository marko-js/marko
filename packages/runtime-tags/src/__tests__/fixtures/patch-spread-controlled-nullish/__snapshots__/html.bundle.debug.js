// template.marko
const $template = "<input><input><details><summary>s</summary></details>";
const $walks = " b b b";
const $setup = [[], [
	"__tests__/template.marko/effect/input_more#0",
	"__tests__/template.marko/effect/input_box#1",
	"__tests__/template.marko/effect/input_field#2"
]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/input_more#0 __tests__/template.marko/effect/input_box#1 __tests__/template.marko/effect/input_field#2; b b ;<input><input><details><summary>s</summary></details>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input.field, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}<input${_attrs(input.box, "#input/1", $scope0_id, "input", 1, $scope0_reason, 1)}>${_el_mark($scope0_id, "#input/1")}<details${_attrs(input.more, "#details/2", $scope0_id, "details", 1, $scope0_reason, 2)}><summary>s</summary></details>${_el_mark($scope0_id, "#details/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_more#0");
	_script($scope0_id, "__tests__/template.marko/effect/input_box#1");
	_script($scope0_id, "__tests__/template.marko/effect/input_field#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["...input.field", "1:11"],
		"EventAttributes:#input/0": ["...input.field", "1:11"],
		"ControlledHandler:#input/1": ["...input.box", "2:11"],
		"EventAttributes:#input/1": ["...input.box", "2:11"],
		"ControlledHandler:#details/2": ["...input.more", "3:13"],
		"EventAttributes:#details/2": ["...input.more", "3:13"]
	});
}, 1);
