// tags/pick.marko
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__r1_a = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { a, ...r1 } = input;
	_html(`<p>${_text_mark($scope0_id, "a", a, _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "b", String(r1.a), $wg__r1_a * 2)} ${_text_mark($scope0_id, "c", String(r1.a), $wg__r1_a * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	let obj = {
		a: 1,
		b: 2
	};
	let show = true;
	const { a, ...rest } = obj;
	const { a: again, ...others } = rest;
	_html(`<p>${_text_mark($scope0_id, "a", a)} ${_text_mark($scope0_id, "b", String(again), 2)} ${_text_mark($scope0_id, "c", JSON.stringify(others), 2)}</p>`);
	_set_scope_reason(42);
	const $childScope = _peek_scope_id();
	pick_default({ a: obj.a });
	const Show = { content: _content("a0", ({ a, ...r1 }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const { a: picked, ...q1 } = r1;
		_html(`<p>${_text_mark($scope1_id, "a", String(picked))} ${_text_mark($scope1_id, "b", JSON.stringify(q1), 2)}</p>`);
		const { a: $a, b: $b, ...q2 } = r1;
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "a", r1.b)} ${_text_mark($scope3_id, "b", String(q2.a), 2)}</p>`);
				_scope($scope3_id, {});
				return 0;
			}
		}, $scope1_id, "c", 1, 1, 0, 0, 1);
		_subscribe($show__closures, _scope($scope1_id, {
			i: r1.b,
			k: q2?.a,
			_: _scope_with_id($scope0_id)
		}), "a1");
	}, $scope0_id) };
	_set_scope_reason(682);
	const $childScope2 = _peek_scope_id();
	Show.content({
		a: obj.a,
		b: obj.b
	});
	_if(() => {
		{
			const $scope2_id = _scope_id();
			const { a: $a2, b: $b2, ...q3 } = obj;
			_html(`<p>${_text_mark($scope2_id, "a", obj.b)} ${_text_mark($scope2_id, "b", String(q3.a), 2)}</p>`);
			_scope($scope2_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "f", 1, 0, 0, 0, 1);
	_html(`<button class=update>Update</button>${_el_mark($scope0_id, "g")}<button class=toggle>Toggle</button>${_el_mark($scope0_id, "h")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		j: obj.a,
		k: obj.b,
		l: show,
		d: _existing_scope($childScope),
		t: $show__closures,
		e: _existing_scope($childScope2)
	});
}, 1);
