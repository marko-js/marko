// template.marko
const $template = "<meta name=description>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<meta name=description>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<meta name=description${_attr("content", input.text, $scope0_id, "#meta/0", $scope0_reason, 0)}>${_el_mark($scope0_id, "#meta/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
