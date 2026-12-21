// tags/child.marko
function same(item) {
	return item;
}
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id();
		_html("<button");
		_attrs_content({
			...item,
			...same(item)
		}, "#button/0", $scope1_id, "button");
		_html(`</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko/effect/item#0");
		_scope($scope1_id, {}, "__tests__/tags/child.marko", "4:2");
	}, 0, $scope0_id, "#text/0", $wg__input_item, $wg__input_item, 0, 0, 1);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ item: attrTag({
		onClick: _resume_scoped(function() {
			count++;
		}, "__tests__/template.marko/fn/$onClick#0", $scope0_id),
		content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`One ${_text_mark($scope1_id, "#text/0", count, 2)}`);
			_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/count#2");
		}, $scope0_id)
	}) });
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/2": $count__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
	_resume_branch($scope0_id);
}, 1);
