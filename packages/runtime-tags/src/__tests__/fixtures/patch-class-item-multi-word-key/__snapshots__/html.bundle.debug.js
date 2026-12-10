// template.marko
const $template = "<span class=badge>x</span>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<span class=badge>x</span>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_class_items("badge", { "is-on now": input.on }, $scope0_id, "#span/0", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "#span/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
