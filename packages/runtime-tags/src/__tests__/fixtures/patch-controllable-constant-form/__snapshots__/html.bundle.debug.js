// template.marko
const $template = "<form><textarea name=msg></textarea><select name=s><option value=a>A</option><option value=b selected>B</option></select><input type=radio name=r checked value=a><input name=q value=default><p> </p><button type=button> </button></form>";
const $walks = "DeD l D m";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;DeD l D ;<form><textarea name=msg></textarea><select name=s><option value=a>A</option><option value=b selected>B</option></select><input type=radio name=r checked value=a><input name=q value=default><p> </p><button type=button> </button></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<form><textarea name=msg></textarea><select name=s><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")} selected>B</option></select><input type=radio name=r checked value=a><input name=q value=default><p>${_text_mark($scope0_id, "#text/0", input.note, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button type=button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</form>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
