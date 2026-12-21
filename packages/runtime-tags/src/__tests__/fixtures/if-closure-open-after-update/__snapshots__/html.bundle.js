// tags/panel.marko
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_a = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			let x = 1;
			{
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", input.a, $wg__input_a)}</span>`);
				_write_if($scope0_reason, 0) && _subscribe($wi__input_a && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1", $wg__input_a);
			}
			_html(`<button>${_text_mark($scope1_id, "c", x + input.b)}</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "b0");
			_scope($scope1_id, {
				d: _write_if($scope0_reason, 4) && x,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 1), $wg__input_show);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && input.a,
		f: ($wg__input_show || $input_a__closures) && input.b,
		g: $wi__input_a && $input_a__closures
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 1;
	let show = false;
	_html(`<button class=inc>increment</button>${_el_mark($scope0_id, "a")}<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_set_scope_reason(170);
	const $childScope = _peek_scope_id();
	panel_default({
		show,
		a: value,
		b: 2
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: value,
		e: show,
		c: _existing_scope($childScope)
	});
}, 1);
