// tags/one.marko
var one_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>one ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2)}</i>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/two.marko
var two_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>two ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2)}</b>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/wrap.marko
var wrap_default = _template("f", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, _write_guard($scope0_reason, 2));
			_html("</section>");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.content });
});

// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_id = _write_if($scope0_reason, 4), $wg__input_id = _write_guard($scope0_reason, 4), $wg__input_which__OR__input_id = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show__OR__input_id = _write_if($scope0_reason, 0), $wi__input_which = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_id__closures = /* @__PURE__ */ new Set();
	const $input_which__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($wg__input_show << 1 | $wg__input_show << 3);
	const $childScope = _peek_scope_id();
	wrap_default({
		show: input.show,
		content: _content_resume("b5", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.which ? one_default : two_default, { id: input.id }, 0, 0, $wg__input_which__OR__input_id);
			_try($scope1_id, "b", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "a", input.id, $wg__input_id)}</p>`);
				$wi__input_show__OR__input_id && _subscribe($wi__input_id && $input_id__closures, _scope($scope3_id, {
					_: _scope_with_id($scope1_id),
					Ch: $wi__input_id && 2
				}), "b1", $wg__input_id);
			}, () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`loading ${_text_mark($scope2_id, "a", input.id, $wg__input_id * 2)}`);
				_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					Ch: $wi__input_id && 1
				}), "b0", $wg__input_id);
			}, void 0, "b2");
			_subscribe($wi__input_id && $input_id__closures, _subscribe($wi__input_which && $input_which__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b3", $wg__input_which__OR__input_id), "b4", $wg__input_which__OR__input_id);
		}, $scope0_id)
	});
	_scope($scope0_id, {
		e: $wi__input_show__OR__input_id && input.which,
		f: input.id,
		h: $wi__input_id && $input_id__closures,
		g: $wi__input_which && $input_which__closures,
		a: _write_if($scope0_reason, 2) && _existing_scope($childScope)
	});
});

// tags/mid.marko
var mid_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_which__OR__input_id = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 4), $wg__input_id = _write_guard($scope0_reason, 6), $wg__input_which = _write_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 1) << 1 | $wg__input_which__OR__input_id << 3 | $wg__input_show << 5 | $wg__input_which << 7 | $wg__input_id << 9);
	const $childScope = _peek_scope_id();
	child_default({
		show: input.show,
		which: input.which,
		id: input.id
	});
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | $wg__input_which__OR__input_id << 3 | $wg__input_show << 5 | $wg__input_id << 7 | $wg__input_which << 9);
	const $childScope2 = _peek_scope_id();
	child_default({
		show: input.show,
		which: input.id === "zz",
		id: String(input.which)
	});
	_write_if($scope0_reason, 3) && _scope($scope0_id, {
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(136);
	const $childScope = _peek_scope_id();
	child_default({
		show: true,
		which: true,
		id: "c"
	});
	_set_scope_reason(522);
	const $childScope2 = _peek_scope_id();
	child_default({
		show: true,
		which: true,
		id: "i0"
	});
	_set_scope_reason(34);
	const $childScope3 = _peek_scope_id();
	child_default({
		show: true,
		which: true,
		id: "c"
	});
	child_default({
		show: true,
		which: true,
		id: "c"
	});
	_set_scope_reason(2210);
	const $childScope4 = _peek_scope_id();
	mid_default({
		show: true,
		which: true,
		id: "c"
	});
	_set_scope_reason(8360);
	const $childScope5 = _peek_scope_id();
	mid_default({
		show: true,
		which: true,
		id: "i0"
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		h: n,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2),
		d: _existing_scope($childScope3),
		f: _existing_scope($childScope4),
		g: _existing_scope($childScope5)
	});
}, 1);
