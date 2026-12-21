// template.marko
const $template = "<form><input><button type=reset></button></form><p> </p><h1> </h1>";
const $walks = "D lD lD l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D lD lD ;<form><input><button type=reset></button></form><p> </p><h1> </h1>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_q = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let draft = input.q;
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", draft, _resume_scoped((_new_draft) => draft = _new_draft, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), 3, $cg__input_q << 1, 0)}>${_el_mark($scope0_id, "#input/0")}<button type=reset></button></form><p>${_text_mark($scope0_id, "#text/1", draft, 1, $cg__input_q << 1, 0)}</p><h1>${_text_mark($scope0_id, "#text/2", input.q, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange"] });
}, 1);
