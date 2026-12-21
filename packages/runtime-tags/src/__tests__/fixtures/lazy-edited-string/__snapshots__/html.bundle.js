// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let second = input.name;
	_html(`<button>${_text_mark($scope0_id, "b", second)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: second });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let first = input.name;
	_html(`<button>${_text_mark($scope0_id, "b", first)}</button>${_el_mark($scope0_id, "a")}`);
	const $childScope = _peek_scope_id();
	$Child_withLoadAssets({ name: input.name });
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		h: first,
		d: _write_if($scope0_reason, 0) && _existing_scope($childScope)
	});
}, 1);
