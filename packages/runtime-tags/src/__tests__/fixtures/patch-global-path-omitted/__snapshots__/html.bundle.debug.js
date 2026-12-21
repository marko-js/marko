// template.marko
const $template = "<div></div><p> </p>";
const $walks = " bD l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; bD ;<div></div><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}<p>${_text_mark($scope0_id, "#text/1", $global$1.k, 1, 4, 0)}</p>`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_k#1", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
