// template.marko
_shells({
	a: "a; ;<ul></ul>",
	a0: "a0; D ;<li class=\"flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm\"> </li>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li${_attr_class_items("flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm", { selected: row.selected }, $scope1_id, "a", $scope0_reason, 0)}>${_text_mark($scope1_id, "b", row.label, $wg__input_rows, $scope0_reason, 0)}</li>${_el_mark($scope1_id, "a", $wg__input_rows)}`);
		_scope($scope1_id, {});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
