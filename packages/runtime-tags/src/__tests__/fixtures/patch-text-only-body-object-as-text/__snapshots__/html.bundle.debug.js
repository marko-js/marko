// template.marko
const $template = "<title></title>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<title></title>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<title>${_escape(input.v, $scope0_id, "PatchTextContent:#title/0", $scope0_reason, 0)}</title>${_el_mark($scope0_id, "#title/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
