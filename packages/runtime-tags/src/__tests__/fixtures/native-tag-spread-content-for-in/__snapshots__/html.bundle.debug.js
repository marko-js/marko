// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input = _write_if($scope0_reason, 0), $wg__input = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_in(input, (name, tag) => {
		const $scope1_id = _scope_id();
		_if(() => {
			if (name !== "content") {
				const $scope2_id = _scope_id();
				_html("<div");
				_attrs_content({
					"data-name": name,
					...tag
				}, "#div/0", $scope2_id, "div");
				_html(`</div>${_el_mark($scope2_id, "#div/0")}`);
				_script($scope2_id, "__tests__/tags/child.marko/effect/tag#0");
				_scope($scope2_id, { _: $wi__input && _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "2:4", { "EventAttributes:#div/0": ["...tag", "2:49"] });
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__input, 0, 0, 0, 1);
		$wi__input && _scope($scope1_id, {}, "__tests__/tags/child.marko", "1:2");
	}, 0, $scope0_id, "#text/0", $wg__input, $wg__input);
	$wi__input && _scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({
		a: attrTag({
			onClick: _resume_scoped(function() {
				count++;
			}, "__tests__/template.marko/fn/$onClick#0", $scope0_id),
			content: _content("__tests__/template.marko/content#1", () => {
				_scope_reason();
				const $scope1_id = _scope_id();
				_html(`A ${_text_mark($scope1_id, "#text/0", count, 2)}`);
				_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/count#2");
			}, $scope0_id)
		}),
		b: attrTag({ content: _content("__tests__/template.marko/content#3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html("B");
		}, $scope0_id) })
	});
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/2": $count__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
	_resume_branch($scope0_id);
}, 1);
