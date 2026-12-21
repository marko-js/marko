// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_list = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.list, (item) => {
		const $scope1_id = _scope_id();
		_html("<button");
		_attrs_content(item, "#button/0", $scope1_id, "button");
		_html(`</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko/effect/item#0");
		_scope($scope1_id, {}, "__tests__/tags/child.marko", "1:2", { "EventAttributes:#button/0": ["...item", "1:37"] });
	}, 0, $scope0_id, "#text/0", $wg__input_list, $wg__input_list, 0, 0, 1);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// tags/wrap.marko
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id();
	child_default({ list: input.item });
	_write_if($scope0_reason, 0) && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/wrap.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	wrap_default({ item: attrTags(attrTag({
		onClick: _resume_scoped(function() {
			count++;
		}, "__tests__/template.marko/fn/$onClick#0", $scope0_id),
		content: _content("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`One ${_text_mark($scope1_id, "#text/0", count, 2)}`);
			_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/count#2");
		}, $scope0_id)
	}), { content: _content("__tests__/template.marko/content#3", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("Two");
	}, $scope0_id) }) });
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/2": $count__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
	_resume_branch($scope0_id);
}, 1);
