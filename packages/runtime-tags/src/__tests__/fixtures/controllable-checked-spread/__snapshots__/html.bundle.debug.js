// tags/checkbox.marko
var checkbox_default = _template("__tests__/tags/checkbox.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs({
		type: "checkbox",
		...input
	}, "#input/0", $scope0_id, "input")}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/checkbox.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/checkbox.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:27"],
		"EventAttributes:#input/0": ["...input", "1:27"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = false;
	const $childScope = _peek_scope_id();
	checkbox_default({
		checked,
		checkedChange: _resume_scoped((_new_checked) => checked = _new_checked, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", String(checked))}</span>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
