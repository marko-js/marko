// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $wg__input_items__OR__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "#text/1", item, $wg__input_items)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#1");
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__input_items__OR__input_show, _write_guard($scope0_reason, 2), 0, 0, 1);
		const format = _resume_scoped(() => item.toUpperCase(), "__tests__/template.marko/fn/$format#0", $scope1_id);
		_html(`<div></div>${_el_mark($scope1_id, "#div/1")}`);
		_scope($scope1_id, {
			item,
			format,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", {
			item: "1:6",
			format: "8:10"
		});
		_debug_assert_hoist(format);
	}, 0, $scope0_id, "#text/0", $wg__input_items__OR__input_show, $wg__input_items);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { input_show: input.show }, "__tests__/template.marko", 0, { input_show: ["input.show"] });
}, 1);
