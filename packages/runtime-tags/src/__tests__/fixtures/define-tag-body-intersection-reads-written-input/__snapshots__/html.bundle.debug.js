// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_p = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_p__closures = new Set();
	let v = 0;
	const D = { content: _content("__tests__/template.marko/content#1", ({ q }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_if(() => {
			if (input.p1 === q) {
				const $scope2_id = _scope_id();
				_html("same");
				_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
				return 0;
			} else {
				const $scope3_id = _scope_id();
				_html("different");
				_scope($scope3_id, {}, "__tests__/template.marko", "4:4");
				return 1;
			}
		}, $scope1_id, "#text/0");
		_subscribe($wi__input_p && $input_p__closures, _scope($scope1_id, {
			q: $wi__input_p && q,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { q: "2:13" }), "__tests__/template.marko/subscribe/input_p1#2");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	D.content({ q: v });
	_script($scope0_id, "__tests__/template.marko/effect/input_p1#0", 0);
	_scope($scope0_id, {
		input_p1: input.p1,
		"ClosureScopes:input_p1/5": $wi__input_p && $input_p__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_p1: ["input.p1"] });
	_resume_branch($scope0_id);
}, 1);
