// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wi__input_k = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_x__closures = new Set();
	const Leaf = { content: _content("__tests__/tags/child.marko_3*content", ({ q }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<u>${_text_mark($scope3_id, "#text/0", q, _write_guard($scope3_reason, 0))}</u>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/tags/child.marko", "1:2");
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/tags/child.marko_1*content", ({ k }) => {
		const $scope1_id = _scope_id();
		const $Outer_content__k__closures = new Set();
		const $Outer_content__v__closures = new Set();
		const $scope1_reason = _scope_reason(), $wg__k = _write_guard($scope1_reason, 0), $wi__k = _write_if($scope1_reason, 0);
		const v = input.x + k;
		const Inner = { content: _content("__tests__/tags/child.marko_2*content", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.x, $wg__input_x)}</i><b>${_text_mark($scope2_id, "#text/1", k, $wg__k)}</b>`);
			_set_scope_reason(($wg__input_x || $wg__k) << 1);
			const $childScope = _peek_scope_id();
			Leaf.content({ q: v });
			($wi__input_x || $wi__k) && _subscribe($Outer_content__v__closures, _subscribe($wi__k && $Outer_content__k__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope2_id, {
				_: _scope_with_id($scope1_id),
				"#childScope/2": _existing_scope($childScope),
				"ClosureSignalIndex:input_x/5": $wi__input_x && 1
			}, "__tests__/tags/child.marko", "6:4"), "__tests__/tags/child.marko_2_input_x#0:3/subscribe", $wg__input_x || $wg__k), "__tests__/tags/child.marko_2_k#1:3/subscribe", $wg__input_x || $wg__k), "__tests__/tags/child.marko_2_v#1:5/subscribe", $wg__input_x || $wg__k);
		}, $scope1_id) };
		Inner.content({});
		($wi__input_x || $wi__k) && _subscribe($wi__input_x && $input_x__closures, _scope($scope1_id, {
			k: $wi__input_x && k,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:k/6": $wi__k && $Outer_content__k__closures,
			"ClosureScopes:v/7": $Outer_content__v__closures
		}, "__tests__/tags/child.marko", "4:2", { k: "4:17" }), "__tests__/tags/child.marko_1_input_x#0:3/subscribe", 0);
		($wi__input_x || $wi__k) && $wg__input_x && _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
	const $childScope2 = _peek_scope_id();
	Outer.content({ k: input.k });
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_x: $wi__input_k && input.x,
		"ClosureScopes:input_x/5": $wi__input_x && $input_x__closures,
		"#childScope/0": $wi__input_k && _existing_scope($childScope2)
	}, "__tests__/tags/child.marko", 0, { input_x: ["input.x"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(42);
	const $childScope = _peek_scope_id();
	child_default({
		x,
		k: x
	});
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
