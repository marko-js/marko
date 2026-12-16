// tags/panel.marko
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 3), $wg__input_value = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_promise__OR__input_value = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $wi__input_value = _write_if($scope0_reason, 4), $wi__input_promise = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_value__closures;
	let $input_promise__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_value__closures ||= /* @__PURE__ */ new Set();
			$input_promise__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.promise, (label) => {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "a", label, $wg__input_promise)} ${_text_mark($scope3_id, "b", input.value, $wg__input_value * 2)}</span>`);
					$wi__input_show__OR__input_promise__OR__input_value && _subscribe($wi__input_value && $input_value__closures, _scope($scope3_id, {}), "b0", $wg__input_promise || $wg__input_value);
				}, _write_guard($scope0_reason, 1));
				$wi__input_show__OR__input_promise__OR__input_value && _subscribe($wi__input_promise && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1", 0);
				$wi__input_show__OR__input_promise__OR__input_value && $wg__input_promise && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "b2");
			$wi__input_show__OR__input_promise__OR__input_value && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", $wg__input_show, $wg__input_show);
	$wi__input_show__OR__input_promise__OR__input_value && _scope($scope0_id, {
		e: $wi__input_show && input.promise,
		f: $wi__input_show && input.value,
		h: $wi__input_value && $input_value__closures,
		g: $wi__input_promise && $input_promise__closures
	});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = 1;
	_html(`<button>increment</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(522 | (_write_guard($scope0_reason, 0) << 5 | _write_guard($scope0_reason, 1) << 7));
	const $childScope = _peek_scope_id();
	panel_default({
		show: input.show,
		value,
		promise: input.promise
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		g: value,
		b: _existing_scope($childScope)
	});
}, 1);
