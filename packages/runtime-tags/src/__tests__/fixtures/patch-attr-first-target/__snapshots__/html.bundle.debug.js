// template.marko
const $template = "<div></div><span></span>";
const $walks = " b b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; b ;<div></div><span></span>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attr("title", input.title, $scope0_id, "#div/0", $scope0_reason, 1)}${_attr("data-x", input.value, $scope0_id, "#div/0", $scope0_reason, 2)}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}<span${_attr("title", input.other, $scope0_id, "#span/1", $scope0_reason, 3)}></span>${_el_mark($scope0_id, "#span/1", _write_guard($scope0_reason, 3))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
