// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && input.p,
		d: _write_if($scope0_reason, 1) && input.q
	});
	return $return;
});

// tags/sync.marko
var sync_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	const double = input.p * 2;
	return input.p + double;
});

// tags/wrap.marko
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0), $wi__input_p = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_p << 1 | $wg__input_p << 3);
	const $childScope = _peek_scope_id();
	let v = child_default({
		p: input.p,
		q: "!"
	});
	$wi__input_p && _var($scope0_id, "b", $childScope, "e0");
	const $return = v;
	$wi__input_p && _scope($scope0_id, { a: _existing_scope($childScope) });
	return $return;
});

// tags/local.marko
var local_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const Double = { content: _content("c1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = input.a * 2;
		$wi__input_a && _subscribe($input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "c2", 0);
		$wi__input_a && _resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let value = Double.content({});
	$wi__input_a && _var($scope0_id, "b", $childScope, "c0");
	_html(`<s>${_text_mark($scope0_id, "c", value + input.a, _write_guard($scope0_reason, 0))}</s>`);
	$wi__input_a && _scope($scope0_id, {
		i: $input_a__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $a__closures = /* @__PURE__ */ new Set();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	let v = child_default({
		p: a,
		q: "!"
	});
	_var($scope0_id, "c", $childScope, "a0");
	_html(`<p>${_text_mark($scope0_id, "d", v + a)}</p>`);
	_set_scope_reason(10);
	const $childScope2 = _peek_scope_id();
	let w = child_default({
		p: true,
		q: "!"
	});
	_var($scope0_id, "f", $childScope2, "a1");
	_html(`<em>${_text_mark($scope0_id, "g", w + a)}</em>`);
	_if(() => {}, $scope0_id, "h", 1, 1, 0, 0, 1);
	const Row = { content: _content("a9", ({ text }) => {
		_scope_id();
		_scope_reason();
		return text + "?";
	}, $scope0_id) };
	const $childScope3 = _peek_scope_id();
	let r = Row.content({ text: v });
	_var($scope0_id, "j", $childScope3, "a2");
	_html(`<strong>${_text_mark($scope0_id, "k", r + a)}</strong>`);
	const Double = { content: _content("a7", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return2 = 2;
		_subscribe($a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a8", 0);
		_resume_branch($scope1_id);
		return $return2;
	}, $scope0_id) };
	const $childScope4 = _peek_scope_id();
	let d = Double.content({});
	_var($scope0_id, "m", $childScope4, "a3");
	_html(`<b>${_text_mark($scope0_id, "n", d + a)}</b>`);
	const $childScope5 = _peek_scope_id();
	let s = sync_default({ p: a });
	_var($scope0_id, "p", $childScope5, "a4");
	_html(`<u>${_text_mark($scope0_id, "q", s + a)}</u>`);
	_set_scope_reason(2);
	const $childScope6 = _peek_scope_id();
	let n = wrap_default({ p: a });
	_var($scope0_id, "s", $childScope6, "a5");
	_html(`<small>${_text_mark($scope0_id, "t", n + a)}</small>`);
	_set_scope_reason(2);
	const $childScope7 = _peek_scope_id();
	local_default({ a });
	_script($scope0_id, "a6");
	_scope($scope0_id, {
		v: a,
		b: _existing_scope($childScope),
		e: _existing_scope($childScope2),
		i: _existing_scope($childScope3),
		a7: $a__closures,
		l: _existing_scope($childScope4),
		o: _existing_scope($childScope5),
		r: _existing_scope($childScope6),
		u: _existing_scope($childScope7)
	});
}, 1);
