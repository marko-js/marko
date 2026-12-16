// tags/card.marko
var card_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", c, {});
	_dynamic_tag($scope0_id, "c", c, {});
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $wi__input_rows__OR__input_label = _write_if($scope0_reason, 0), $wg__input_rows = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= /* @__PURE__ */ new Set();
		card_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			forTo(2, 1, 1, (i) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", input.label, $wg__input_label)}</b>`);
				$wi__input_rows__OR__input_label && _subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", $wg__input_label);
			});
			$wi__input_rows__OR__input_label && _scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, $scope1_id) });
		$wi__input_rows__OR__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, "id", $scope0_id, "a", $wg__input_rows, $wg__input_rows);
	$wi__input_rows__OR__input_label && _scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && input.label,
		f: $wi__input_label && $input_label__closures
	});
}, 1);
