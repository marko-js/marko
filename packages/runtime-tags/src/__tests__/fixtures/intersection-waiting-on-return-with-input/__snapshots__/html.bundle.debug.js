// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && input.p,
		input_q: _write_if($scope0_reason, 1) && input.q
	}, "__tests__/tags/child.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	});
	return $return;
});

// tags/sync.marko
var sync_default = _template("__tests__/tags/sync.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const double = input.p * 2;
	const $return = input.p + double;
	return $return;
});

// tags/wrap.marko
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0), $wi__input_p = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input_p << 1 | $wg__input_p << 3);
	const $childScope = _peek_scope_id();
	let v = child_default({
		p: input.p,
		q: "!"
	});
	$wi__input_p && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/wrap.marko/var/v#0");
	const $return = v;
	$wi__input_p && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/wrap.marko", 0);
	return $return;
});

// tags/local.marko
var local_default = _template("__tests__/tags/local.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const Double = { content: _content("__tests__/tags/local.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $return = input.a * 2;
		$wi__input_a && _subscribe($input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/local.marko", "1:2"), "__tests__/tags/local.marko/subscribe/input_a#2", 0);
		$wi__input_a && _resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let value = Double.content({});
	$wi__input_a && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/local.marko/var/value#0");
	_html(`<s>${_text_mark($scope0_id, "#text/2", value + input.a, _write_guard($scope0_reason, 0))}</s>`);
	$wi__input_a && _scope($scope0_id, {
		"ClosureScopes:input_a/8": $input_a__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/local.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $a__closures = new Set();
	let a = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	let v = child_default({
		p: a,
		q: "!"
	});
	_var($scope0_id, "#scopeOffset/2", $childScope, "__tests__/template.marko/var/v#0");
	_html(`<p>${_text_mark($scope0_id, "#text/3", v + a)}</p>`);
	_set_scope_reason(10);
	const $childScope2 = _peek_scope_id();
	let w = child_default({
		p: a > 0,
		q: "!"
	});
	_var($scope0_id, "#scopeOffset/5", $childScope2, "__tests__/template.marko/var/w#1");
	_html(`<em>${_text_mark($scope0_id, "#text/6", w + a)}</em>`);
	_if(() => {
		if (a > 1) {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", w)}</i>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/7", 1, 1, 0, 0, 1);
	const Row = { content: _content("__tests__/template.marko/content#9", ({ text }) => {
		const $scope3_id = _scope_id();
		_scope_reason();
		const $return = text + "?";
		return $return;
	}, $scope0_id) };
	const $childScope3 = _peek_scope_id();
	let r = Row.content({ text: v });
	_var($scope0_id, "#scopeOffset/9", $childScope3, "__tests__/template.marko/var/r#2");
	_html(`<strong>${_text_mark($scope0_id, "#text/10", r + a)}</strong>`);
	const Double = { content: _content("__tests__/template.marko/content#7", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const t = a * 2;
		const $return2 = t;
		_subscribe($a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2"), "__tests__/template.marko/subscribe/a#8", 0);
		_resume_branch($scope1_id);
		return $return2;
	}, $scope0_id) };
	const $childScope4 = _peek_scope_id();
	let d = Double.content({});
	_var($scope0_id, "#scopeOffset/12", $childScope4, "__tests__/template.marko/var/d#3");
	_html(`<b>${_text_mark($scope0_id, "#text/13", d + a)}</b>`);
	const $childScope5 = _peek_scope_id();
	let s = sync_default({ p: a });
	_var($scope0_id, "#scopeOffset/15", $childScope5, "__tests__/template.marko/var/s#4");
	_html(`<u>${_text_mark($scope0_id, "#text/16", s + a)}</u>`);
	_set_scope_reason(2);
	const $childScope6 = _peek_scope_id();
	let n = wrap_default({ p: a });
	_var($scope0_id, "#scopeOffset/18", $childScope6, "__tests__/template.marko/var/n#5");
	_html(`<small>${_text_mark($scope0_id, "#text/19", n + a)}</small>`);
	_set_scope_reason(2);
	const $childScope7 = _peek_scope_id();
	local_default({ a });
	_script($scope0_id, "__tests__/template.marko/effect#6");
	_scope($scope0_id, {
		a,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/4": _existing_scope($childScope2),
		"#childScope/8": _existing_scope($childScope3),
		"ClosureScopes:a/33": $a__closures,
		"#childScope/11": _existing_scope($childScope4),
		"#childScope/14": _existing_scope($childScope5),
		"#childScope/17": _existing_scope($childScope6),
		"#childScope/20": _existing_scope($childScope7)
	}, "__tests__/template.marko", 0, { a: "1:6" });
}, 1);
