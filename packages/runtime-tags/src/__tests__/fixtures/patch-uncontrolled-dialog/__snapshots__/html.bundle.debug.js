// template.marko
const $template = "<dialog><p>Body</p></dialog>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<dialog><p>Body</p></dialog>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<dialog${_attr_dialog_open($scope0_id, "#dialog/0", input.open, 0, 1, $scope0_reason, 0)}><p>Body</p></dialog>${_el_mark($scope0_id, "#dialog/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
