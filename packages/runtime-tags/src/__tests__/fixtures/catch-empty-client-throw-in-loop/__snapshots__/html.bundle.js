// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let failed = false;
			_html(`<button>${_text_mark($scope2_id, "b", item)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_subscribe($wi__input_items && $for_content__item__closures, _scope($scope2_id, {
				c: $wi__input_items && failed,
				_: _scope_with_id($scope1_id)
			}), "a1");
		}, void 0, 1);
		_scope($scope1_id, {
			c: item,
			d: $wi__input_items && $for_content__item__closures
		});
	}, 0, $scope0_id, "a", $wg__input_items, $wg__input_items);
	$wi__input_items && _scope($scope0_id, {});
}, 1);
