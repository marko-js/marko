// tags/my-select.marko
var my_select_default = _template("__tests__/tags/my-select.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $select_input = input;
	_html("<select");
	_attrs_select_value($scope0_id, "#select/0", $select_input, () => {
		_attrs_content($select_input, "#select/0", $scope0_id, "select");
		_html("</select>");
	});
	_html(_el_mark($scope0_id, "#select/0"));
	_script($scope0_id, "__tests__/tags/my-select.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/my-select.marko", 0, {
		"ControlledHandler:#select/0": ["...input", "1:12"],
		"EventAttributes:#select/0": ["...input", "1:12"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "b";
	const $childScope = _peek_scope_id();
	my_select_default({
		value,
		valueChange: _resume_scoped(function(v) {
			value = v;
		}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id),
		content: _content("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option><option${_attr_option_value("c")}>C</option>`);
		}, $scope0_id)
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", value)}</span>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
