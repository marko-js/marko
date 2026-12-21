// tags/panel.marko
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wg__input_suffix = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_suffix = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_suffix__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			$input_suffix__closures ||= /* @__PURE__ */ new Set();
			let open = true;
			_html(`<button>toggle</button>${_el_mark($scope1_id, "a")}`);
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.label, $wg__input_label)}${_text_mark($scope2_id, "b", input.suffix, $wg__input_suffix * 2)}</span>`);
					_subscribe($wi__input_suffix && $input_suffix__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "b1", $wg__input_label || $wg__input_suffix), "b2", $wg__input_label || $wg__input_suffix);
					return 0;
				}
			}, $scope1_id, "b", 1, 1, 0, 0, 1);
			_script($scope1_id, "b0");
			_scope($scope1_id, {
				c: open,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", $wg__input_show, $wg__input_show);
	_scope($scope0_id, {
		e: ($wg__input_show || $input_label__closures) && input.label,
		f: ($wg__input_show || $input_label__closures) && input.suffix,
		g: $wi__input_label && $input_label__closures,
		h: $wi__input_suffix && $input_suffix__closures
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let visible = false;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "a")}`);
	panel_default({
		show: false,
		label: "hidden",
		suffix: "unused"
	});
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	panel_default({
		show: visible,
		label: "kept",
		suffix: "!"
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: visible,
		c: _existing_scope($childScope)
	});
}, 1);
