// template.marko
const $template = "<form method=POST action=/send><input name=msg><input name=plain></form><p> </p>";
const $walks = " D b lD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; D b lD ;<form method=POST action=/send><input name=msg><input name=plain></form><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	_html(`<form method=POST action=/send><input${_attr_input_value($scope0_id, "#input/1", msg, _resume_scoped((_new_msg) => msg = _new_msg, "__tests__/template.marko_0/valueChange", $scope0_id))} name=msg>${_el_mark($scope0_id, "#input/1")}<input${_attr_input_value($scope0_id, "#input/2", input.plain, 0, 1, $scope0_reason, 1)} name=plain>${_el_mark($scope0_id, "#input/2", _write_guard($scope0_reason, 1))}</form>${_el_mark($scope0_id, "#form/0")}<p>${_text_mark($scope0_id, "#text/3", msg)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_msg#8/fill", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, { msg }, "__tests__/template.marko", 0, {
		msg: "1:8",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
