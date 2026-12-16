// tags/panel.marko
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 3), $wg__input_value = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_promise__OR__input_value = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $wi__input_value = _write_if($scope0_reason, 4), $wi__input_promise = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_value__closures;
	let $input_promise__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_value__closures ||= new Set();
			$input_promise__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.promise, (label) => {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "#text/0", label, $wg__input_promise)} ${_text_mark($scope3_id, "#text/1", input.value, $wg__input_value * 2)}</span>`);
					$wi__input_show__OR__input_promise__OR__input_value && _subscribe($wi__input_value && $input_value__closures, _scope($scope3_id, {}, "__tests__/tags/panel.marko", "3:6"), "__tests__/tags/panel.marko_3_input_value#0:5/subscribe", $wg__input_promise || $wg__input_value);
				}, _write_guard($scope0_reason, 1));
				$wi__input_show__OR__input_promise__OR__input_value && _subscribe($wi__input_promise && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "2:4"), "__tests__/tags/panel.marko_2_input_promise#0:4/subscribe", 0);
				$wi__input_show__OR__input_promise__OR__input_value && $wg__input_promise && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/tags/panel.marko_4*content");
			$wi__input_show__OR__input_promise__OR__input_value && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", $wg__input_show, $wg__input_show);
	$wi__input_show__OR__input_promise__OR__input_value && _scope($scope0_id, {
		input_promise: $wi__input_show && input.promise,
		input_value: $wi__input_show && input.value,
		"ClosureScopes:input_value/7": $wi__input_value && $input_value__closures,
		"ClosureScopes:input_promise/6": $wi__input_promise && $input_promise__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_promise: ["input.promise"],
		input_value: ["input.value"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = 1;
	_html(`<button>increment</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(522 | (_write_guard($scope0_reason, 0) << 5 | _write_guard($scope0_reason, 1) << 7));
	const $childScope = _peek_scope_id();
	panel_default({
		show: input.show,
		value,
		promise: input.promise
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		value,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { value: "1:6" });
}, 1);
