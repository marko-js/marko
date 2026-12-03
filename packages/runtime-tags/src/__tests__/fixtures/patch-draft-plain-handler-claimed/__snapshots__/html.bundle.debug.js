// template.marko
const $template = "<a href=/next class=next> </a><a href=#top class=top>top</a><button>fifty</button>";
const $walks = " D l b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; D l b ;<a href=/next class=next> </a><a href=#top class=top>top</a><button>fifty</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	_html(`<a href=/next class=next>${_text_mark($scope0_id, "#text/1", page)}</a>${_el_mark($scope0_id, "#a/0")}<a href=#top class=top>top</a>${_el_mark($scope0_id, "#a/2")}<button>fifty</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_page#7/fill", page, 1, $scope0_reason, 0);
	_scope($scope0_id, { page }, "__tests__/template.marko", 0, { page: "1:8" });
}, 1);
