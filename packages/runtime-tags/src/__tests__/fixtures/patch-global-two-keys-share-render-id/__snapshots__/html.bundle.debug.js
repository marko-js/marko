// template.marko
const $template = "<button>t</button><p> </p><i> </i>";
const $walks = " bD lD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; bD lD ;<button>t</button><p> </p><i> </i>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", n + $global$1.a + $global$1.b)}</p><i>${_text_mark($scope0_id, "#text/2", $global$1.b + n + $global$1.a)}</i>`);
	_fill_global_subscribe("__tests__/template.marko_0_n#3_$global_a#6_$global_b#7", $scope0_id, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#3/fill", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
