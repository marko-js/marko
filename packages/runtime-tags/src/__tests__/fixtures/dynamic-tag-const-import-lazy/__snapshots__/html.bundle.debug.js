// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.value, _write_guard($scope0_reason, 0))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, {
		input_valueChange: input.valueChange,
		input_value: input.value
	}, "__tests__/child.marko", 0, {
		input_valueChange: ["input.valueChange"],
		input_value: ["input.value"]
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const type = $Child_withLoadAssets;
	let value = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	$Child_withLoadAssets({
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/2", value)}</span>`);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
