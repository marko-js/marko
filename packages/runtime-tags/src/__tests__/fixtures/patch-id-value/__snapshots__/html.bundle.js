// template.marko
_shells({ a: "a; D%c%c%;<div><!> <!> <!></div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_z = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const x = _id("A");
	const z = input.z || _id("B");
	const y = _id("C");
	_html(`<div${_attr("id", z, $scope0_id, "a", $scope0_reason, 0)}>${_text_mark($scope0_id, "b", x, 0, 0, 0)} ${_text_mark($scope0_id, "c", y, 0, 0, 0)} ${_text_mark($scope0_id, "d", z, $wg__input_z * 2, $scope0_reason, 0)}</div>${_el_mark($scope0_id, "a", $wg__input_z)}`);
	_scope($scope0_id, {});
}, 1);
