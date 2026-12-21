// child-a.marko
var child_a_default = _template("__tests__/child-a.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span class=a>${_text_mark($scope0_id, "#text/0", input.value, $wg__input_value)}</span>`);
	_script($scope0_id, "__tests__/child-a.marko/effect#0", $wg__input_value);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/child-a.marko", 0);
});

// child-b.marko
var child_b_default = _template("__tests__/child-b.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span class=b>${_text_mark($scope0_id, "#text/0", input.value * 2, $wg__input_value)}</span>`);
	_script($scope0_id, "__tests__/child-b.marko/effect#0", $wg__input_value);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/child-b.marko", 0);
});

// template.marko
const $ChildA_withLoadAssets = withLoadAssets(() => child_a_default, "__tests__/child-a.marko", flush, "ready:__tests__/child-a.marko");
const $ChildB_withLoadAssets = withLoadAssets(() => child_b_default, "__tests__/child-b.marko", flush, "ready:__tests__/child-b.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 0;
	_html(`<button>Inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	$ChildA_withLoadAssets({ value });
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id();
	$ChildB_withLoadAssets({ value });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		value,
		"#childScope/2": _existing_scope($childScope),
		"#childScope/4": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { value: "4:6" });
}, 1);
