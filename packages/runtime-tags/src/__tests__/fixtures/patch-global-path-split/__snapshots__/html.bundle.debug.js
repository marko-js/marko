// template.marko
const $template = "<div></div><div></div><div></div>";
const $walks = " b b b";
const $setup = [[], [
	"__tests__/template.marko/effect#0",
	"__tests__/template.marko/effect#1",
	"__tests__/template.marko/effect#2"
]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0 __tests__/template.marko/effect#1 __tests__/template.marko/effect#2; b b ;<div></div><div></div><div></div>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}<div></div>${_el_mark($scope0_id, "#div/1")}<div></div>${_el_mark($scope0_id, "#div/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
