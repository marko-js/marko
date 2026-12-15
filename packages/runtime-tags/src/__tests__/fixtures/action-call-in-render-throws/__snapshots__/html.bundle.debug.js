// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.save(), _write_guard($scope0_reason, 0))}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// template.marko
function $saveFn2() {}
_resume("__tests__/template.marko_0/saveFn2", $saveFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $saveFn = $saveFn2;
	let [save] = _action($scope0_id, "__tests__/template.marko_0_$pattern#2/action");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ save });
	_scope($scope0_id, {
		$saveFn,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { $saveFn: 0 });
}, 1);
