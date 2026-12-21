// template.marko
_shells({ a: "a; b ;<div></div><span></span>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attr("title", input.title, $scope0_id, "a", $scope0_reason, 1)}${_attr("data-x", input.value, $scope0_id, "a", $scope0_reason, 2)}></div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<span${_attr("title", input.other, $scope0_id, "b", $scope0_reason, 3)}></span>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 3))}`);
	_scope($scope0_id, {});
}, 1);
