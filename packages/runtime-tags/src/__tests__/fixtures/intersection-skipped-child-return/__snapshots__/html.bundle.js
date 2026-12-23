// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const active = input.count > 0;
	_html(`<button>Show</button>${_el_mark($scope0_id, "a")}`);
	const $return = active + "!";
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: active });
	return $return;
});

// tags/pair.marko
var pair_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.active + input.suffix;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && input.active,
		d: _write_if($scope0_reason, 1) && input.suffix
	});
	return $return;
});

// tags/wrap.marko
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_active__OR__input_suffix = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id();
	let value = pair_default({
		active: input.active,
		suffix: input.suffix
	});
	$wi__input_active__OR__input_suffix && _var($scope0_id, "b", $childScope, "e0");
	const $return = value;
	$wi__input_active__OR__input_suffix && _scope($scope0_id, { a: _existing_scope($childScope) });
	return $return;
});

// tags/panel.marko
var panel_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_count = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_count__closures = /* @__PURE__ */ new Set();
	const Row = { content: _content("d1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const active = input.count > 0;
		_html(`<button>Test</button>${_el_mark($scope1_id, "a")}`);
		const $return = active + "!";
		_script($scope1_id, "d2");
		_subscribe($wi__input_count && $input_count__closures, _scope($scope1_id, {
			b: active,
			_: $wi__input_count && _scope_with_id($scope0_id)
		}), "d3");
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let r = Row.content({});
	$wi__input_count && _var($scope0_id, "b", $childScope, "d0");
	_html(`<p>${_text_mark($scope0_id, "c", r + input.count, _write_guard($scope0_reason, 0))}</p>`);
	$wi__input_count && _scope($scope0_id, {
		g: r,
		i: $input_count__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	let suffix = "!";
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}<button>!</button>${_el_mark($scope0_id, "b")}`);
	const $childScope = _peek_scope_id();
	let a = child_default({ count });
	_var($scope0_id, "d", $childScope, "a0");
	_html(`<p>${_text_mark($scope0_id, "e", a + count)}</p>`);
	_set_scope_reason(42);
	const $childScope2 = _peek_scope_id();
	let b = pair_default({
		active: true,
		suffix
	});
	_var($scope0_id, "g", $childScope2, "a1");
	_html(`<em>${_text_mark($scope0_id, "h", b + count)}</em>`);
	_set_scope_reason(42);
	const $childScope3 = _peek_scope_id();
	let c = wrap_default({
		active: true,
		suffix
	});
	_var($scope0_id, "j", $childScope3, "a2");
	_if(() => {}, $scope0_id, "k", 1, 1, 0, 0, 1);
	const Row = { content: _content("a5", ({ active, suffix }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = active + suffix;
		_scope($scope2_id, {
			c: active,
			d: suffix
		});
		return $return;
	}, $scope0_id) };
	_set_scope_reason(42);
	const $childScope4 = _peek_scope_id();
	let d = Row.content({
		active: true,
		suffix
	});
	_var($scope0_id, "m", $childScope4, "a3");
	_html(`<strong>${_text_mark($scope0_id, "n", d + count)}</strong>`);
	_set_scope_reason(2);
	const $childScope5 = _peek_scope_id();
	panel_default({ count });
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		p: count,
		q: suffix,
		r: a,
		s: b,
		u: c,
		v: d,
		c: _existing_scope($childScope),
		f: _existing_scope($childScope2),
		i: _existing_scope($childScope3),
		l: _existing_scope($childScope4),
		o: _existing_scope($childScope5)
	});
}, 1);
