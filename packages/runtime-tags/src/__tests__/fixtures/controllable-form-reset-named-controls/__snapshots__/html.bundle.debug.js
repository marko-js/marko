// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "initial";
	_html(`<form id=edit><input name=elements><input name=length><button type=reset>Reset</button></form><input${_attr_input_value($scope0_id, "#input/0", value, _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id))} name=note form=edit>${_el_mark($scope0_id, "#input/0")}<p>${_text_mark($scope0_id, "#text/1", value)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange"] });
}, 1);
