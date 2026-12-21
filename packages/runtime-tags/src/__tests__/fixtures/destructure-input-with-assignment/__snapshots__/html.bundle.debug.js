// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const { valueChange: $valueChange, value, ...rest } = input;
	_html("<div");
	_attrs_content(rest, "#div/0", $scope0_id, "div");
	_html(`</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/rest#0");
	_script($scope0_id, "__tests__/tags/child.marko/effect/$valueChange#1");
	_scope($scope0_id, { $valueChange }, "__tests__/tags/child.marko", 0, {
		$valueChange: "3:11",
		"EventAttributes:#div/0": ["...rest", "5:8"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = 1;
	child_default({
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id),
		content: _content("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(_text_mark($scope1_id, "#text/0", value));
			_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:1"), "__tests__/template.marko/subscribe/value#2");
		}, $scope0_id)
	});
	_scope($scope0_id, { "ClosureScopes:value/2": $value__closures }, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
