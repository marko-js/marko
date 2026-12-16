// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = "initial";
	_html(`<form id=edit><input name=elements><input name=length><button type=reset>Reset</button></form><input${_attr_input_value($scope0_id, "a", value, _resume_scoped((_new_value) => value = _new_value, "a0", $scope0_id))} name=note form=edit>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", value)}</p>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
