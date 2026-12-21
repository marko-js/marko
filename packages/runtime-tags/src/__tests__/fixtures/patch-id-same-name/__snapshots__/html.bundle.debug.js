// template.marko
const $template = "<button> </button><div><input><label> </label></div><div><input></div><!><!>";
const $walks = " D lD b D mD l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D lD b D mD l%;<button> </button><div><input><label> </label></div><div><input></div><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2; ;<input>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const x = _id("x");
	const $x = _id("_x");
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<div><input${_attr("id", x, $scope0_id, "#input/2", 0, 0)}><label${_attr("for", x, $scope0_id, "#label/3", 0, 0)}>${_text_mark($scope0_id, "#text/4", n)}</label></div><div><input${_attr("id", $x, $scope0_id, "#input/5", 0, 0)}></div>`);
	_for_of([{ k: "a b" }, { k: "a]" }], (item) => {
		const $scope1_id = _scope_id();
		const y = _id("y");
		_html(`<input${_attr("id", y, $scope1_id, "#input/0", 0, 0)}>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
	}, "k", $scope0_id, "#text/6", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", 0, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
