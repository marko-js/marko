// tags/child.marko
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title__OR__input_fail = _write_guard($scope0_reason, 0), $wg__input_slow = _write_guard($scope0_reason, 3), $wi__input_slow = _write_if($scope0_reason, 3), $wi__input_title = _write_if($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	const $input_fail__closures = new Set();
	const $input_slow__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "#text/0", input.slow, (v) => {
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "#text/0", v, $wg__input_slow)}</em>`);
			$wi__input_slow && _scope($scope5_id, {}, "__tests__/tags/child.marko", "10:4");
		}, $wg__input_slow);
		$wi__input_slow && _subscribe($input_slow__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "9:2"), "__tests__/tags/child.marko_3_input_slow#0:5/subscribe", 0);
		$wi__input_slow && _resume_branch($scope3_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", check(input.title, input.fail), $wg__input_title__OR__input_fail)}</p>`);
			_subscribe($wi__input_fail && $input_fail__closures, _subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "14:6"), "__tests__/tags/child.marko_2_input_title#0:3/subscribe", $wg__input_title__OR__input_fail), "__tests__/tags/child.marko_2_input_fail#0:4/subscribe", $wg__input_title__OR__input_fail);
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", err.message, _write_guard($scope4_reason, 0))}</p>`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {}, "__tests__/tags/child.marko", "16:8");
		}, 0, "__tests__/tags/child.marko_4*content");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "13:4");
	}, void 0, "__tests__/tags/child.marko_1*content");
	_scope($scope0_id, {
		input_title: input.title,
		input_fail: input.fail,
		"ClosureScopes:input_title/6": $wi__input_title && $input_title__closures,
		"ClosureScopes:input_fail/7": $wi__input_fail && $input_fail__closures,
		"ClosureScopes:input_slow/8": $wi__input_slow && $input_slow__closures
	}, "__tests__/tags/child.marko", 0, {
		input_title: ["input.title"],
		input_fail: ["input.fail"]
	});
});

// tags/mid.marko
var mid_default = _template("__tests__/tags/mid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title__OR__input_fail = _write_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_title__OR__input_fail << 1 | $wg__input_title << 3 | $wg__input_fail << 5);
	const $childScope = _peek_scope_id();
	child_default({
		title: input.title,
		fail: input.fail,
		slow: resolveAfter("m1", 2)
	});
	_set_scope_reason($wg__input_title__OR__input_fail << 1 | $wg__input_fail << 3 | $wg__input_title << 5);
	const $childScope2 = _peek_scope_id();
	child_default({
		title: String(input.fail),
		fail: input.title === "zz",
		slow: resolveAfter("m2", 2)
	});
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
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
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	child_default({
		title: "t" + n,
		fail: false,
		slow: resolveAfter("s1", 2)
	});
	_set_scope_reason(34);
	const $childScope2 = _peek_scope_id();
	child_default({
		title: "t",
		fail: n > 5,
		slow: resolveAfter("s2", 2)
	});
	child_default({
		title: "t",
		fail: false,
		slow: resolveAfter("s3", 2)
	});
	_set_scope_reason(42);
	const $childScope3 = _peek_scope_id();
	child_default({
		title: "t" + n,
		fail: n > 5,
		slow: resolveAfter("s4", 2)
	});
	_set_scope_reason(10);
	const $childScope4 = _peek_scope_id();
	mid_default({
		title: "t" + n,
		fail: false
	});
	_set_scope_reason(34);
	const $childScope5 = _peek_scope_id();
	mid_default({
		title: "t",
		fail: n > 5
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		n,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2),
		"#childScope/4": _existing_scope($childScope3),
		"#childScope/5": _existing_scope($childScope4),
		"#childScope/6": _existing_scope($childScope5)
	}, "__tests__/template.marko", 0, { n: "2:6" });
}, 1);
