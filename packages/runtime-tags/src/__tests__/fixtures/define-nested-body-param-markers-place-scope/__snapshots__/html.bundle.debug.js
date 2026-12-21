// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Outer = { content: _content("__tests__/tags/child.marko/content#0", ({ x }) => {
		const $scope1_id = _scope_id();
		const $Outer_content__x__closures = new Set();
		const $scope1_reason = _scope_reason();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label)}</i>`);
		const Inner = { content: _content("__tests__/tags/child.marko/content#2", ({ p }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<b>${_text_mark($scope2_id, "#text/0", x + p, _write_guard($scope2_reason, 0))}</b>`);
			_write_if($scope2_reason, 0) && _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "3:4", { p: "3:19" });
		}, $scope1_id) };
		_set_scope_reason($wg__input_label << 1);
		const $childScope = _peek_scope_id();
		Inner.content({ p: input.label });
		$wi__input_label && _subscribe($input_label__closures, _scope($scope1_id, {
			x,
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope)
		}, "__tests__/tags/child.marko", "1:2", { x: "1:17" }), "__tests__/tags/child.marko/subscribe/input_label#1", $wg__input_label);
	}, $scope0_id) };
	Outer.content({ x: 1 });
	$wi__input_label && _scope($scope0_id, { "ClosureScopes:input_label/4": $input_label__closures }, "__tests__/tags/child.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ label: n });
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
