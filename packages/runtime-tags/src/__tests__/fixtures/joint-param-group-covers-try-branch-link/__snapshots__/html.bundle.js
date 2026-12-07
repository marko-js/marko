// tags/child.marko
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: /* @__PURE__ */ new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title__OR__input_fail = _write_guard($scope0_reason, 0), $wg__input_slow = _write_guard($scope0_reason, 3), $wi__input_slow = _write_if($scope0_reason, 3), $wi__input_title = _write_if($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_slow__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "a", input.slow, (v) => {
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "a", v, $wg__input_slow)}</em>`);
			$wi__input_slow && _scope($scope5_id, {});
		}, $wg__input_slow);
		$wi__input_slow && _subscribe($input_slow__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), "b3", 0);
		$wi__input_slow && _resume_branch($scope3_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", check(input.title, input.fail), $wg__input_title__OR__input_fail)}</p>`);
			_subscribe($wi__input_fail && $input_fail__closures, _subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b0", $wg__input_title__OR__input_fail), "b1", $wg__input_title__OR__input_fail);
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "a", err.message, _write_guard($scope4_reason, 0))}</p>`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {});
		}, 0, "b2");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, "b4");
	_scope($scope0_id, {
		d: input.title,
		e: input.fail,
		g: $wi__input_title && $input_title__closures,
		h: $wi__input_fail && $input_fail__closures,
		i: $wi__input_slow && $input_slow__closures
	});
});

// tags/mid.marko
var mid_default = _template("c", (input) => {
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
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	child_default({
		title: "t0",
		fail: false,
		slow: resolveAfter("s1", 2)
	});
	_set_scope_reason(34);
	const $childScope2 = _peek_scope_id();
	child_default({
		title: "t",
		fail: false,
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
		title: "t0",
		fail: false,
		slow: resolveAfter("s4", 2)
	});
	_set_scope_reason(10);
	const $childScope4 = _peek_scope_id();
	mid_default({
		title: "t0",
		fail: false
	});
	_set_scope_reason(34);
	const $childScope5 = _peek_scope_id();
	mid_default({
		title: "t",
		fail: false
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		h: n,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2),
		e: _existing_scope($childScope3),
		f: _existing_scope($childScope4),
		g: _existing_scope($childScope5)
	});
}, 1);
