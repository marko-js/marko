// tags/card.marko
var card_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Other = { content: _content_resume("b0", () => {
		_scope_id();
		_scope_reason();
		_html("<b>other</b>");
	}, $scope0_id) };
	let c = input.content;
	_html(`<button>switch</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", c, {});
	_dynamic_tag($scope0_id, "c", c, {});
	_script($scope0_id, "b1");
	_scope($scope0_id, { g: Other });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 3), $wi__input_rows__OR__input_show__OR__input_label = _write_if($scope0_reason, 1), $wg__input_rows = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_show__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= /* @__PURE__ */ new Set();
		$input_show__closures ||= /* @__PURE__ */ new Set();
		card_default({ content: _content("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					const uid = _id();
					_html(`<input${_attr("id", uid)}><label${_attr("for", uid)}>${_text_mark($scope3_id, "c", input.label, $wg__input_label)}</label>`);
					$wi__input_rows__OR__input_show__OR__input_label && _subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", $wg__input_label);
					return 0;
				}
			}, $scope2_id, "a", $wg__input_show, $wg__input_show);
			$wi__input_rows__OR__input_show__OR__input_label && _subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", $wg__input_show);
		}, $scope1_id) });
		$wi__input_rows__OR__input_show__OR__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, "id", $scope0_id, "a", $wg__input_rows, $wg__input_rows);
	$wi__input_rows__OR__input_show__OR__input_label && _scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && input.show,
		f: _write_if($scope0_reason, 0) && input.label,
		h: $wi__input_label && $input_label__closures,
		g: $wi__input_show && $input_show__closures
	});
}, 1);
