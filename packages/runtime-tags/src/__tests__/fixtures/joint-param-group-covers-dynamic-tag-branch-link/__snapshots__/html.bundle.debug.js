// tags/one.marko
var one_default = _template("__tests__/tags/one.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>one ${_text_mark($scope0_id, "#text/0", input.id, _write_guard($scope0_reason, 0) * 2)}</i>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/one.marko", 0);
});

// tags/two.marko
var two_default = _template("__tests__/tags/two.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>two ${_text_mark($scope0_id, "#text/0", input.id, _write_guard($scope0_reason, 0) * 2)}</b>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/two.marko", 0);
});

// tags/wrap.marko
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 2));
			_html("</section>");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { input_content: input.content }, "__tests__/tags/wrap.marko", 0, { input_content: ["input.content"] });
});

// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_id = _write_if($scope0_reason, 4), $wg__input_id = _write_guard($scope0_reason, 4), $wg__input_which__OR__input_id = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show__OR__input_id = _write_if($scope0_reason, 0), $wi__input_which = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_id__closures = new Set();
	const $input_which__closures = new Set();
	_set_scope_reason($wg__input_show << 1 | $wg__input_show << 3);
	const $childScope = _peek_scope_id();
	wrap_default({
		show: input.show,
		content: _content_resume("__tests__/tags/child.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.which ? one_default : two_default, { id: input.id }, 0, 0, $wg__input_which__OR__input_id);
			_try($scope1_id, "#text/1", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "#text/0", input.id, $wg__input_id)}</p>`);
				$wi__input_show__OR__input_id && _subscribe($wi__input_id && $input_id__closures, _scope($scope3_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_id/7": $wi__input_id && 2
				}, "__tests__/tags/child.marko", "5:4"), "__tests__/tags/child.marko_3_input_id#0:5/subscribe", $wg__input_id);
			}, () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`loading ${_text_mark($scope2_id, "#text/0", input.id, $wg__input_id * 2)}`);
				_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_id/7": $wi__input_id && 1
				}, "__tests__/tags/child.marko", "7:6"), "__tests__/tags/child.marko_2_input_id#0:5/subscribe", $wg__input_id);
			}, void 0, "__tests__/tags/child.marko_2*content");
			_subscribe($wi__input_id && $input_id__closures, _subscribe($wi__input_which && $input_which__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "3:2"), "__tests__/tags/child.marko_1_input_which#0:4/subscribe", $wg__input_which__OR__input_id), "__tests__/tags/child.marko_1_input_id#0:5/subscribe", $wg__input_which__OR__input_id);
		}, $scope0_id)
	});
	_scope($scope0_id, {
		input_which: $wi__input_show__OR__input_id && input.which,
		input_id: input.id,
		"ClosureScopes:input_id/7": $wi__input_id && $input_id__closures,
		"ClosureScopes:input_which/6": $wi__input_which && $input_which__closures,
		"#childScope/0": _write_if($scope0_reason, 2) && _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, {
		input_which: ["input.which"],
		input_id: ["input.id"]
	});
});

// tags/mid.marko
var mid_default = _template("__tests__/tags/mid.marko", (input) => {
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
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/mid.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(136);
	const $childScope = _peek_scope_id();
	child_default({
		show: true,
		which: n % 2 === 0,
		id: "c"
	});
	_set_scope_reason(522);
	const $childScope2 = _peek_scope_id();
	child_default({
		show: true,
		which: true,
		id: "i" + n
	});
	_set_scope_reason(34);
	const $childScope3 = _peek_scope_id();
	child_default({
		show: n % 2 === 0,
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
		which: n % 2 === 0,
		id: "c"
	});
	_set_scope_reason(8360);
	const $childScope5 = _peek_scope_id();
	mid_default({
		show: true,
		which: true,
		id: "i" + n
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		n,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2),
		"#childScope/3": _existing_scope($childScope3),
		"#childScope/5": _existing_scope($childScope4),
		"#childScope/6": _existing_scope($childScope5)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
