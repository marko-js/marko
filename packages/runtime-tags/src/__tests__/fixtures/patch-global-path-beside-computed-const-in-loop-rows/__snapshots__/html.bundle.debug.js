// template.marko
const $template = "<button>+</button><ul></ul>";
const $walks = " b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b ;<button>+</button><ul></ul>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 2;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_until(n, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		const d = [2].map(String)[0];
		_html(`<li>${_text_mark($scope1_id, "#text/0", d + ":" + $global$1.x.y, $scope0_page)}</li>`);
		_fill_global_subscribe("__tests__/template.marko_1_$global_x#0:10_d#1", $scope0_id, 1);
		_scope($scope1_id, { d: $scope0_page && d }, "__tests__/template.marko", "4:4", { d: "5:12" });
	}, 0, $scope0_id, "#ul/1", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#2/fill", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
