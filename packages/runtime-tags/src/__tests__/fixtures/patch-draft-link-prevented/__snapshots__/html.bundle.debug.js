// template.marko
const $template = "<a href=/next class=stay>stay</a><a href=/next class=go>go</a><p> </p>";
const $walks = " b bD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b bD ;<a href=/next class=stay>stay</a><a href=/next class=go>go</a><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	_html(`<a href=/next class=stay>stay</a>${_el_mark($scope0_id, "#a/0")}<a href=/next class=go>go</a>${_el_mark($scope0_id, "#a/1")}<p>${_text_mark($scope0_id, "#text/2", page)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_page#6/fill", page, 1, $scope0_reason, 0);
	_scope($scope0_id, { page }, "__tests__/template.marko", 0, { page: "1:8" });
}, 1);
