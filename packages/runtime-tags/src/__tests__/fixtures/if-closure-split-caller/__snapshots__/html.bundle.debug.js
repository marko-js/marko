// tags/panel.marko
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wg__input_suffix = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_suffix = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_suffix__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			$input_suffix__closures ||= new Set();
			let open = true;
			_html(`<button>toggle</button>${_el_mark($scope1_id, "#button/0")}`);
			_if(() => {
				if (open) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label)}${_text_mark($scope2_id, "#text/1", input.suffix, $wg__input_suffix * 2)}</span>`);
					_subscribe($wi__input_suffix && $input_suffix__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}, "__tests__/tags/panel.marko", "4:4"), "__tests__/tags/panel.marko/subscribe/input_label#1", $wg__input_label || $wg__input_suffix), "__tests__/tags/panel.marko/subscribe/input_suffix#2", $wg__input_label || $wg__input_suffix);
					return 0;
				}
			}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
			_script($scope1_id, "__tests__/tags/panel.marko/effect#0");
			_scope($scope1_id, {
				open,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/panel.marko", "1:2", { open: "2:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", $wg__input_show, $wg__input_show);
	_scope($scope0_id, {
		input_label: ($wg__input_show || $input_label__closures) && input.label,
		input_suffix: ($wg__input_show || $input_label__closures) && input.suffix,
		"ClosureScopes:input_label/6": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_suffix/7": $wi__input_suffix && $input_suffix__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_suffix: ["input.suffix"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let visible = false;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "#button/0")}`);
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
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		visible,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { visible: "1:6" });
}, 1);
