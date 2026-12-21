// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", x)}</button>${_el_mark($scope0_id, "a")}`);
	const $return = x;
	_script($scope0_id, "b1");
	_scope($scope0_id, {
		c: x,
		U: _resume_scoped((_new_x) => x = _new_x, "b0", $scope0_id) || void 0
	});
	return $return;
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	counter_default({});
	_var($scope0_id, "b", $childScope, "a0");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<button class=reset>reset</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", $wg__input_show, $wg__input_show, 0, 0, 1);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
