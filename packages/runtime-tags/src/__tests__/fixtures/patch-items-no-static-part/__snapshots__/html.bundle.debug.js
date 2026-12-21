// template.marko
const $template = "<span>x</span><p>y</p>";
const $walks = " b b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; b ;<span>x</span><p>y</p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_class_items("", { on: input.on }, $scope0_id, "#span/0", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "#span/0", _write_guard($scope0_reason, 0))}<p${_attr_style_items("", { color: input.color }, $scope0_id, "#p/1", $scope0_reason, 1)}>y</p>${_el_mark($scope0_id, "#p/1", _write_guard($scope0_reason, 1))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
