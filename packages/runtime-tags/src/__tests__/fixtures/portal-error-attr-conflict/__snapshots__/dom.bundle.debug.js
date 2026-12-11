// template.marko
const $template = "";
const $walks = "";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	if ("dark") _portal_seed($scope, 0, _portal_el("body"), (e) => e.removeAttribute("data-theme"));
});
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => {
	if ("light") _portal_seed($scope, 1, _portal_el("body"), (e) => e.removeAttribute("data-theme"));
});
function $setup($scope) {
	_portal_attr($scope, 0, _portal_el("body"), "data-theme", "dark");
	_portal_attr($scope, 1, _portal_el("body"), "data-theme", "light");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
