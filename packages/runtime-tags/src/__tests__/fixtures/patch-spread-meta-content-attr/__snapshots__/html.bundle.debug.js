// template.marko
const $template = "<meta>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko_0_input_attrs#3"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_input_attrs#3; ;<meta>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<meta${_attrs(input.attrs, "#meta/0", $scope0_id, "meta", 0, $scope0_reason, 0)}>${_el_mark($scope0_id, "#meta/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_input_attrs#3");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "EventAttributes:#meta/0": ["...input.attrs", "1:10"] });
}, 1);
