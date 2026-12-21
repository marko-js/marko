// template.marko
const $template = "<main><p> </p></main><button> </button>";
const $walks = " E m D l";
const $setup = [[], ["__tests__/template.marko/effect#0", "__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0 __tests__/template.marko/effect#1; E m D ;<main><p> </p></main><button> </button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<main><p>${_text_mark($scope0_id, "#text/1", $global$1.data.title, 1, 4, 0)}</p></main>${_el_mark($scope0_id, "#main/0")}<button>${_text_mark($scope0_id, "#text/3", n)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
