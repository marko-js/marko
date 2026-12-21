// template.marko
const $template = "<form method=post><input name=title></form><h1> </h1><p> </p>";
const $walks = "D lD lD l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D lD lD ;<form method=post><input name=title></form><h1> </h1><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_post_title = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let title = input.post.title;
	_html(`<form method=post><input${_attr_input_value($scope0_id, "#input/0", title, _resume_scoped((_new_title) => title = _new_title, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), 3, $cg__input_post_title << 1, 0)} name=title>${_el_mark($scope0_id, "#input/0")}</form><h1>${_text_mark($scope0_id, "#text/1", title, 1, $cg__input_post_title << 1, 0)}</h1><p>${_text_mark($scope0_id, "#text/2", input.post.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#input/0": ["valueChange"] });
}, 1);
