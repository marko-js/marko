// tags/panel.marko
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_a__OR__input_b = _write_if($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 5), $wi__input_b = _write_if($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	let $input_b__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			$input_b__closures ||= /* @__PURE__ */ new Set();
			_html("<span>");
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_html(`<i>${_text_mark($scope2_id, "a", input.a + ":" + JSON.stringify(input.b), $wg__input_a__OR__input_b)}</i>`);
					$wi__input_show__OR__input_a__OR__input_b && _subscribe($wi__input_b && $input_b__closures, _subscribe($wi__input_a && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "c0", $wg__input_a__OR__input_b), "c1", $wg__input_a__OR__input_b);
					return 0;
				}
			}, $scope1_id, "a", $wg__input_show, $wg__input_show, $wg__input_show, "</span>", 1);
			$wi__input_show__OR__input_a__OR__input_b && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", $wg__input_show, $wg__input_show, 0, 0, 1);
	$wi__input_show__OR__input_a__OR__input_b && _scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && input.a,
		f: _write_if($scope0_reason, 0) && input.b,
		h: $wi__input_a && $input_a__closures,
		i: $wi__input_b && $input_b__closures
	});
});

// tags/mid.marko
var mid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_b__OR__input_show = _write_guard($scope0_reason, 2), $wg__input_a__OR__input_show = _write_guard($scope0_reason, 1), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $wg__input_a__OR__input_b__OR__input_show = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 6), $wg__input_b = _write_guard($scope0_reason, 5), $wg__input_a = _write_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_a__OR__input_show << 1 | $wg__input_b__OR__input_show << 3 | $wg__input_a__OR__input_b << 5 | $wg__input_a__OR__input_b__OR__input_show << 7 | $wg__input_show << 9 | $wg__input_a << 11 | $wg__input_b << 13);
	const $childScope = _peek_scope_id();
	panel_default({
		a: input.a,
		b: input.b,
		show: input.show
	});
	_set_scope_reason($wg__input_b__OR__input_show << 1 | $wg__input_a__OR__input_show << 3 | $wg__input_a__OR__input_b << 5 | $wg__input_a__OR__input_b__OR__input_show << 7 | $wg__input_show << 9 | $wg__input_b << 11 | $wg__input_a << 13);
	const $childScope2 = _peek_scope_id();
	panel_default({
		a: input.b,
		b: input.a,
		show: input.show
	});
	_set_scope_reason($wg__input_show << 1 | $wg__input_a__OR__input_show << 3 | $wg__input_a << 5 | $wg__input_a__OR__input_show << 7 | $wg__input_show << 9 | $wg__input_a << 13);
	const $childScope3 = _peek_scope_id();
	panel_default({
		a: 1,
		b: input.a,
		show: input.show
	});
	_write_if($scope0_reason, 3) && _scope($scope0_id, {
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2),
		c: _write_if($scope0_reason, 1) && _existing_scope($childScope3)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2210);
	const $childScope = _peek_scope_id();
	panel_default({
		a: n,
		b: 1,
		show: true
	});
	_set_scope_reason(8360);
	const $childScope2 = _peek_scope_id();
	panel_default({
		a: 1,
		b: n,
		show: true
	});
	_set_scope_reason(10410);
	const $childScope3 = _peek_scope_id();
	panel_default({
		a: n,
		b: n,
		show: true
	});
	_set_scope_reason(650);
	const $childScope4 = _peek_scope_id();
	panel_default({
		a: 1,
		b: 1,
		show: true
	});
	_set_scope_reason(2730);
	const $childScope5 = _peek_scope_id();
	panel_default({
		a: n,
		b: 1,
		show: true
	});
	_set_scope_reason(8360);
	const $childScope6 = _peek_scope_id();
	panel_default({
		a: 1,
		b: { value: n },
		show: true
	});
	_set_scope_reason(650);
	const $childScope7 = _peek_scope_id();
	mid_default({
		a: n,
		b: 1,
		show: true
	});
	_set_scope_reason(10410);
	const $childScope8 = _peek_scope_id();
	mid_default({
		a: 1,
		b: n,
		show: true
	});
	mid_default({
		a: 1,
		b: 1,
		show: true
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		k: n,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2),
		d: _existing_scope($childScope3),
		e: _existing_scope($childScope4),
		f: _existing_scope($childScope5),
		g: _existing_scope($childScope6),
		h: _existing_scope($childScope7),
		i: _existing_scope($childScope8)
	});
}, 1);
