// template.marko
const $template = "<main><h1> </h1><a> </a></main>";
const $walks = "E l D m";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;E l D ;<main><h1> </h1><a> </a></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", `a&b${input.name}<c`, $wg__input_name, $scope0_reason, 1)}</h1><a${_attr("title", input.on ? "a\"b" : "c'd", $scope0_id, "#a/1", $scope0_reason, 2)}${_attr("data-x", input.flag && "on", $scope0_id, "#a/1", $scope0_reason, 3)}>${_text_mark($scope0_id, "#text/2", input.name, $wg__input_name, $scope0_reason, 1)}</a>${_el_mark($scope0_id, "#a/1", _write_guard($scope0_reason, 0))}</main>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
