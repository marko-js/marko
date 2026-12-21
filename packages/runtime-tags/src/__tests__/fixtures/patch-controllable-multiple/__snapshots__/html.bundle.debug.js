// template.marko
const $template = "<main><h1> </h1><select><option value=a>A</option><option value=b>B</option></select></main>";
const $walks = "E l l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;E l ;<main><h1> </h1><select><option value=a>A</option><option value=b>B</option></select></main>" });
function $valueChange(next) {
	document.querySelector("main").dataset.choice = String(next);
}
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_attr_select_value($scope0_id, "#select/1", input.choice, $valueChange, () => {
		_html(`<select${_attr("multiple", input.many, $scope0_id, "#select/1", $scope0_reason, 1)}><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option></select>`);
	}, 3, $scope0_reason, 2);
	_html(`${_el_mark($scope0_id, "#select/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#select/1": ["valueChange", "3:50"] });
}, 1);
