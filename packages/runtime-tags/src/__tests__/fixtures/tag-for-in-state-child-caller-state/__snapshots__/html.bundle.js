// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.a, _write_guard($scope0_reason, 1))}${_text_mark($scope0_id, "b", input.b, _write_guard($scope0_reason, 2) * 2)}${_text_mark($scope0_id, "c", typeof input.get === "function" ? input.get() : "", _write_guard($scope0_reason, 0) * 2)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/shape.marko
var shape_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_sel = _write_guard($scope0_reason, 2), $wg__input_obj = _write_guard($scope0_reason, 1), $wg__input_obj__OR__input_sel = _write_guard($scope0_reason, 0), $wi__input_b = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $rendered;
	const $input_b__closures = /* @__PURE__ */ new Set();
	const $s__closures = /* @__PURE__ */ new Set();
	let s = 0;
	_for_in(input.obj, (k, v) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		let $rendered2;
		_if(() => {
			if (k === input.sel) {
				const $scope2_id = _scope_id();
				$rendered2 = 1;
				_set_scope_reason(42);
				const $childScope = _peek_scope_id();
				child_default({
					a: v + s,
					b: input.b
				});
				_subscribe($s__closures, _subscribe($wi__input_b && $input_b__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "c0", 0), "c1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", $wg__input_obj__OR__input_sel, $wg__input_sel, 0, 0, 1);
		_scope($scope1_id, {
			M: _write_if($scope0_reason, 2) && k,
			e: ($wg__input_sel || $rendered2) && v,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", $wg__input_obj__OR__input_sel, $wg__input_obj);
	_html(`<button></button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "c2");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && input.sel,
		g: ($wg__input_obj || $rendered) && input.b,
		h: s,
		j: $wi__input_b && $input_b__closures,
		k: $s__closures
	});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let b = "x";
	_html(`<button class=b>b</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(128 | (_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5));
	const $childScope = _peek_scope_id();
	shape_default({
		obj: input.obj,
		sel: input.sel,
		b
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		g: b,
		b: _existing_scope($childScope)
	});
}, 1);
