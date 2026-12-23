// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, ($item) => {
		const $scope1_id = _scope_id();
		const { children } = $item;
		_for_of(children, (item) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", $item.name, $wg__input_items)} (${_text_mark($scope2_id, "b", $item.kind, $wg__input_items * 2)}) / ${_text_mark($scope2_id, "c", item.name, $wg__input_items * 2)}</p>`);
			$wi__input_items && _scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, 0, $scope1_id, "a", $wg__input_items, $wg__input_items, 0, 0, 1);
		$wi__input_items && _scope($scope1_id, {});
	}, 0, $scope0_id, "a", $wg__input_items, $wg__input_items);
	$wi__input_items && _scope($scope0_id, {});
}, 1);
