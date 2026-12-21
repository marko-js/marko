// tags/my-input.marko
function num(v) {
	return +v;
}
var my_input_default = _template("__tests__/tags/my-input.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.count, input.countChange && _resume_scoped(($next) => input.countChange(num($next)), "__tests__/tags/my-input.marko/fn/$valueChange#0", $scope0_id))} type=number>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/my-input.marko/effect#1");
	_scope($scope0_id, {
		$countChange: input.countChange,
		count: _write_if($scope0_reason, 0) && input.count
	}, "__tests__/tags/my-input.marko", 0, {
		$countChange: ["input.countChange"],
		count: "4:10",
		"ControlledHandler:#input/0": ["valueChange"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = 0;
	const $childScope = _peek_scope_id();
	my_input_default({
		count: value,
		countChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$countChange#0", $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", value)} ${_text_mark($scope0_id, "#text/2", typeof value, 2)}</span>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
