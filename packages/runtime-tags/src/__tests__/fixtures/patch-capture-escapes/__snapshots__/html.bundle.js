// template.marko
_shells({ a: "a;E l D ;<main><h1> </h1><a> </a></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", `a&b${input.name}<c`, $wg__input_name, $scope0_reason, 1)}</h1><a${_attr("title", input.on ? "a\"b" : "c'd", $scope0_id, "b", $scope0_reason, 2)}${_attr("data-x", input.flag && "on", $scope0_id, "b", $scope0_reason, 3)}>${_text_mark($scope0_id, "c", input.name, $wg__input_name, $scope0_reason, 1)}</a>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 0))}</main>`);
	_scope($scope0_id, {});
}, 1);
