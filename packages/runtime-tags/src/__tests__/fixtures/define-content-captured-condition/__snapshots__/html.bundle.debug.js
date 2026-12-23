// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	const Row = { content: _content("__tests__/tags/child.marko/content#0", ({ content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", content, {}, 0, 0, 0);
				$wi__input_show && _scope($scope2_id, {}, "__tests__/tags/child.marko", "2:4");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__input_show, $wg__input_show);
		$wi__input_show && _subscribe($input_show__closures, _scope($scope1_id, {
			content,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "1:2", { content: "1:15" }), "__tests__/tags/child.marko/subscribe/input_show#1", $wg__input_show);
	}, $scope0_id) };
	Row.content({ content: _content_resume("__tests__/tags/child.marko/content#2", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<b>hi</b>");
	}, $scope0_id) });
	$wi__input_show && _scope($scope0_id, { "ClosureScopes:input_show/4": $input_show__closures }, "__tests__/tags/child.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ show });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		show,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
