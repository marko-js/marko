// template.marko
const $template = "<input class=left><input class=typed>";
const $walks = " b b";
const $setup = [[], ["__tests__/template.marko/effect/input_attrs#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/input_attrs#0; b ;<input class=left><input class=typed>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input class=left${_attrs_partial(input.attrs, { class: 1 }, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}<input class=typed${_attrs_partial(input.attrs, { class: 1 }, "#input/1", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["...input.attrs", "1:16"],
		"EventAttributes:#input/0": ["...input.attrs", "1:16"],
		"ControlledHandler:#input/1": ["...input.attrs", "2:17"],
		"EventAttributes:#input/1": ["...input.attrs", "2:17"]
	});
}, 1);
