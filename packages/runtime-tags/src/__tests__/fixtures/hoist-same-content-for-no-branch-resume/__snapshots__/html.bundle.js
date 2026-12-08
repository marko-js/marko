// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<div></div>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_scope($scope1_id, { c: item });
	}, 0, $scope0_id, "a", $wg__input_items, $wg__input_items, 0, 0, 1);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
}, 1);
