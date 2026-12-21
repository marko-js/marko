// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "x";
	_attr_select_value($scope0_id, "#select/0", value, _resume_scoped(function(v) {
		value = v;
	}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), () => {
		_html(`<select><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option><option${_attr_option_value("c")}>C</option></select>`);
	});
	_html(`${_el_mark($scope0_id, "#select/0")}<span>${_text_mark($scope0_id, "#text/1", value)}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#select/0": ["valueChange", "2:21"] });
}, 1);
