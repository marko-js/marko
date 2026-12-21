// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = input.value;
	_html(`<button class=child>${_text_mark($scope0_id, "#text/1", input.value, _write_guard($scope0_reason, 0))}: ${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 0;
	_html(`<button class=parent>parent: ${_text_mark($scope0_id, "#text/1", value, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	$Child_withLoadAssets({ value });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		value,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { value: "3:6" });
}, 1);
