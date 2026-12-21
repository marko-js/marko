// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; D ;<button> </button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = { self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope0_id) };
	_html(`<button>${_text_mark($scope0_id, "#text/1", typeof a.self)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/a#2", a);
	_scope($scope0_id, { a }, "__tests__/template.marko", 0, { a: "1:6" });
}, 1);
