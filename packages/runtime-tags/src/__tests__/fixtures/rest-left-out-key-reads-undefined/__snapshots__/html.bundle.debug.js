// tags/pick.marko
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__r1_a = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { a, ...r1 } = input;
	_html(`<p>${_text_mark($scope0_id, "#text/0", a, _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/1", String(r1.a), $wg__r1_a * 2)} ${_text_mark($scope0_id, "#text/2", String(r1.a), $wg__r1_a * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/pick.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let obj = {
		a: 1,
		b: 2
	};
	let show = true;
	const { a, ...rest } = obj;
	const { a: again, ...others } = rest;
	_html(`<p>${_text_mark($scope0_id, "#text/0", a)} ${_text_mark($scope0_id, "#text/1", String(again), 2)} ${_text_mark($scope0_id, "#text/2", JSON.stringify(others), 2)}</p>`);
	_set_scope_reason(42);
	const $childScope = _peek_scope_id();
	pick_default({ a: obj.a });
	const Show = { content: _content("__tests__/template.marko/content#1", ({ a, ...r1 }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const { a: picked, ...q1 } = r1;
		_html(`<p>${_text_mark($scope1_id, "#text/0", String(picked))} ${_text_mark($scope1_id, "#text/1", JSON.stringify(q1), 2)}</p>`);
		const { a: $a, b: $b, ...q2 } = r1;
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "#text/0", r1.b)} ${_text_mark($scope3_id, "#text/1", String(q2.a), 2)}</p>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "10:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		_subscribe($show__closures, _scope($scope1_id, {
			b: r1.b,
			q2_a: q2?.a,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "7:2", {
			b: "11:14",
			q2_a: ["q2.a", "11:20"]
		}), "__tests__/template.marko/subscribe/show#2");
	}, $scope0_id) };
	_set_scope_reason(682);
	const $childScope2 = _peek_scope_id();
	Show.content({
		a: obj.a,
		b: obj.b
	});
	const on = true;
	_if(() => {
		if (on) {
			const $scope2_id = _scope_id();
			const { a: $a2, b: $b2, ...q3 } = obj;
			_html(`<p>${_text_mark($scope2_id, "#text/0", obj.b)} ${_text_mark($scope2_id, "#text/1", String(q3.a), 2)}</p>`);
			_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "17:2");
			return 0;
		}
	}, $scope0_id, "#text/5", 1, 0, 0, 0, 1);
	_html(`<button class=update>Update</button>${_el_mark($scope0_id, "#button/6")}<button class=toggle>Toggle</button>${_el_mark($scope0_id, "#button/7")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		obj_a: obj.a,
		obj_b: obj.b,
		show,
		"#childScope/3": _existing_scope($childScope),
		"ClosureScopes:show/19": $show__closures,
		"#childScope/4": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		obj_a: ["obj.a", "1:6"],
		obj_b: ["obj.b", "1:6"],
		show: "2:6"
	});
}, 1);
