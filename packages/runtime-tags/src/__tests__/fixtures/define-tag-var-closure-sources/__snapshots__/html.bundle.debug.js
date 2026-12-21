// tags/sum-with.marko
var sum_with_default = _template("__tests__/tags/sum-with.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = new Set();
	const Sum = { content: _content("__tests__/tags/sum-with.marko/content#1", ({ a }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $return = a + input.n;
		$wi__input_n && _subscribe($input_n__closures, _scope($scope1_id, {
			a,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/sum-with.marko", "1:2", { a: "1:15" }), "__tests__/tags/sum-with.marko/subscribe/input_n#2", 0);
		$wi__input_n && _resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let x = Sum.content({ a: 1 });
	$wi__input_n && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/sum-with.marko/var/x#0");
	_html(`<div>${_text_mark($scope0_id, "#text/2", x, _write_guard($scope0_reason, 0))}</div>`);
	$wi__input_n && _scope($scope0_id, {
		"ClosureScopes:input_n/7": $input_n__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/sum-with.marko", 0, { input_n: ["input.n"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	sum_with_default({ n });
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
