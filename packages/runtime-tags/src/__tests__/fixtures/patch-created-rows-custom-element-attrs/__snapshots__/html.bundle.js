// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: "a0; ;<x-row></x-row>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<x-row${_attr("label", item.label, $scope1_id, "a", $scope0_reason, 0)}${_attr("data-id", item.id, $scope1_id, "a", $scope0_reason, 0)}></x-row>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0))}`);
		_scope($scope1_id, {});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
