// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $wg__input_items__OR__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "b", item, $wg__input_items)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a1");
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", $wg__input_items__OR__input_show, _write_guard($scope0_reason, 2), 0, 0, 1);
		const format = _resume_scoped(() => item.toUpperCase(), "a0", $scope1_id);
		_html(`<div></div>${_el_mark($scope1_id, "b")}`);
		_scope($scope1_id, {
			d: item,
			e: format,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", $wg__input_items__OR__input_show, $wg__input_items);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.show });
}, 1);
