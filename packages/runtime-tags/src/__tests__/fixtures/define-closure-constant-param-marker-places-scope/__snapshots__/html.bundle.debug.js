// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wi__input_z = _write_if($scope0_reason, 2), $wi__input_x__OR__input_z = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_x__closures = new Set();
	const $input_z__closures = new Set();
	const Leaf = { content: _content("__tests__/tags/child.marko_3*content", ({ q }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<u>${_text_mark($scope3_id, "#text/0", q, _write_guard($scope3_reason, 0))}</u>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/tags/child.marko", "1:2");
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/tags/child.marko_1*content", ({ k }) => {
		const $scope1_id = _scope_id();
		const $Outer_content__v__closures = new Set();
		const $scope1_reason = _scope_reason();
		const v = input.x + k;
		const Inner = { content: _content("__tests__/tags/child.marko_2*content", ({ z }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wg__z = _write_guard($scope2_reason, 0);
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.x + z, $wg__input_x || $wg__z)}</i>`);
			_set_scope_reason($wg__input_x << 1);
			const $childScope = _peek_scope_id();
			Leaf.content({ q: v });
			($wi__input_x || _write_if($scope2_reason, 0)) && _subscribe($wi__input_x && $Outer_content__v__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope2_id, {
				z: $wi__input_x && z,
				_: _scope_with_id($scope1_id),
				"#childScope/1": $wi__input_x && _existing_scope($childScope),
				"ClosureSignalIndex:input_x/5": $wi__input_x && 1
			}, "__tests__/tags/child.marko", "6:4", { z: "6:19" }), "__tests__/tags/child.marko_2_input_x#0:3/subscribe", $wg__input_x || $wg__z), "__tests__/tags/child.marko_2_v#1:5/subscribe", $wg__input_x || $wg__z);
		}, $scope1_id) };
		_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
		const $childScope2 = _peek_scope_id();
		Inner.content({ z: input.z });
		$wi__input_x__OR__input_z && _subscribe($wi__input_z && $input_z__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope1_id, {
			k: $wi__input_x && k,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:v/7": $wi__input_x && $Outer_content__v__closures,
			"#childScope/0": $wi__input_z && _existing_scope($childScope2)
		}, "__tests__/tags/child.marko", "4:2", { k: "4:17" }), "__tests__/tags/child.marko_1_input_x#0:3/subscribe", 0), "__tests__/tags/child.marko_1_input_z#0:4/subscribe", 0);
		$wi__input_x__OR__input_z && _resume_branch($scope1_id);
	}, $scope0_id) };
	Outer.content({ k: 1 });
	$wi__input_x__OR__input_z && _scope($scope0_id, {
		input_x: $wi__input_z && input.x,
		"ClosureScopes:input_x/5": $wi__input_x && $input_x__closures,
		"ClosureScopes:input_z/6": $wi__input_z && $input_z__closures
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
		z: x
	});
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
