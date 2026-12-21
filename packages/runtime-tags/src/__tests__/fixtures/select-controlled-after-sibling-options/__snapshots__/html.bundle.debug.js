// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "b";
	_html(`<select id=uncontrolled><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option></select>`);
	_attr_select_value($scope0_id, "#select/0", value, _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), () => {
		_html(`<select id=controlled><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option></select>`);
	});
	_html(`${_el_mark($scope0_id, "#select/0")}<div>${_text_mark($scope0_id, "#text/1", value)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#select/0": ["valueChange"] });
}, 1);
