// template.marko
const $template = "<form method=post><input name=title></form>";
const $walks = "D l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;D ;<form method=post><input name=title></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=post><input${_attr_input_value($scope0_id, "#input/0", input.post.title, 0, 1, $scope0_reason, 0)} name=title>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
