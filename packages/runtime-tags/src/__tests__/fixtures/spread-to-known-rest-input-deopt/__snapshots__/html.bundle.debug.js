// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { class: _class, ...rest } = input;
	_html(" <span");
	_attrs_content({
		class: _class,
		...rest
	}, "#span/0", $scope0_id, "span");
	_html(`</span>${_el_mark($scope0_id, "#span/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/_class+rest#0");
	_scope($scope0_id, {
		_class: _write_if($scope0_reason, 1) && _class,
		rest: _write_if($scope0_reason, 0) && rest
	}, "__tests__/tags/child.marko", 0, {
		_class: "1:17",
		rest: "1:28",
		"EventAttributes:#span/0": ["...rest", "2:23"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($wg__input << 1 | $wg__input << 3);
	const $childScope = _peek_scope_id();
	child_default({
		"data-foo": 1,
		...input
	});
	_write_if($scope0_reason, 0) && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
