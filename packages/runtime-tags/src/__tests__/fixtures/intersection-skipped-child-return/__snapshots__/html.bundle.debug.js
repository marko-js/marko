// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const active = input.count > 0;
	_html(`<button>Show</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = active + "!";
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { active }, "__tests__/tags/child.marko", 0, { active: "1:8" });
	return $return;
});

// tags/pair.marko
var pair_default = _template("__tests__/tags/pair.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.active + input.suffix;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_active: _write_if($scope0_reason, 2) && input.active,
		input_suffix: _write_if($scope0_reason, 1) && input.suffix
	}, "__tests__/tags/pair.marko", 0, {
		input_active: ["input.active"],
		input_suffix: ["input.suffix"]
	});
	return $return;
});

// tags/wrap.marko
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_active__OR__input_suffix = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id();
	let value = pair_default({
		active: input.active,
		suffix: input.suffix
	});
	$wi__input_active__OR__input_suffix && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/wrap.marko/var/value#0");
	const $return = value;
	$wi__input_active__OR__input_suffix && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/wrap.marko", 0);
	return $return;
});

// tags/panel.marko
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_count = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_count__closures = new Set();
	const Row = { content: _content("__tests__/tags/panel.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const active = input.count > 0;
		_html(`<button>Test</button>${_el_mark($scope1_id, "#button/0")}`);
		const $return = active + "!";
		_script($scope1_id, "__tests__/tags/panel.marko/effect#2");
		_subscribe($wi__input_count && $input_count__closures, _scope($scope1_id, {
			active,
			_: $wi__input_count && _scope_with_id($scope0_id)
		}, "__tests__/tags/panel.marko", "1:2", { active: "2:10" }), "__tests__/tags/panel.marko/subscribe/input_count#3");
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let r = Row.content({});
	$wi__input_count && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/panel.marko/var/r#0");
	_html(`<p>${_text_mark($scope0_id, "#text/2", r + input.count, _write_guard($scope0_reason, 0))}</p>`);
	$wi__input_count && _scope($scope0_id, {
		r,
		"ClosureScopes:input_count/8": $input_count__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/panel.marko", 0, { r: "6:6" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	let suffix = "!";
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}<button>!</button>${_el_mark($scope0_id, "#button/1")}`);
	const $childScope = _peek_scope_id();
	let a = child_default({ count });
	_var($scope0_id, "#scopeOffset/3", $childScope, "__tests__/template.marko/var/a#0");
	_html(`<p>${_text_mark($scope0_id, "#text/4", a + count)}</p>`);
	_set_scope_reason(42);
	const $childScope2 = _peek_scope_id();
	let b = pair_default({
		active: count > 0,
		suffix
	});
	_var($scope0_id, "#scopeOffset/6", $childScope2, "__tests__/template.marko/var/b#1");
	_html(`<em>${_text_mark($scope0_id, "#text/7", b + count)}</em>`);
	_set_scope_reason(42);
	const $childScope3 = _peek_scope_id();
	let c = wrap_default({
		active: count > 0,
		suffix
	});
	_var($scope0_id, "#scopeOffset/9", $childScope3, "__tests__/template.marko/var/c#2");
	_if(() => {
		if (count > 1) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", c)}</i>`);
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/10", 1, 1, 0, 0, 1);
	const Row = { content: _content("__tests__/template.marko/content#5", ({ active, suffix }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		const $return = active + suffix;
		_scope($scope2_id, {
			active,
			suffix
		}, "__tests__/template.marko", "11:2", {
			active: "11:15",
			suffix: "11:23"
		});
		return $return;
	}, $scope0_id) };
	_set_scope_reason(42);
	const $childScope4 = _peek_scope_id();
	let d = Row.content({
		active: count > 0,
		suffix
	});
	_var($scope0_id, "#scopeOffset/12", $childScope4, "__tests__/template.marko/var/d#3");
	_html(`<strong>${_text_mark($scope0_id, "#text/13", d + count)}</strong>`);
	_set_scope_reason(2);
	const $childScope5 = _peek_scope_id();
	panel_default({ count });
	_script($scope0_id, "__tests__/template.marko/effect#4");
	_scope($scope0_id, {
		count,
		suffix,
		a,
		b,
		c,
		d,
		"#childScope/2": _existing_scope($childScope),
		"#childScope/5": _existing_scope($childScope2),
		"#childScope/8": _existing_scope($childScope3),
		"#childScope/11": _existing_scope($childScope4),
		"#childScope/14": _existing_scope($childScope5)
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		suffix: "2:6",
		a: "5:8",
		b: "7:7",
		c: "9:7",
		d: "14:6"
	});
}, 1);
